from django.db.models import Count
from rest_framework import decorators, permissions, response, status, viewsets
from rest_framework.exceptions import PermissionDenied
from .models import Ticket, TicketComment
from .serializers import CommentCreateSerializer, CommentSerializer, TicketSerializer

class TicketViewSet(viewsets.ModelViewSet):
    serializer_class = TicketSerializer
    def get_queryset(self):
        qs = Ticket.objects.select_related("owner", "assigned_to").prefetch_related("comments__author")
        if not self.request.user.is_staff:
            qs = qs.filter(owner=self.request.user)
        status_filter = self.request.query_params.get("status")
        category = self.request.query_params.get("category")
        search = self.request.query_params.get("search")
        if status_filter:
            qs = qs.filter(status=status_filter)
        if category:
            qs = qs.filter(category__iexact=category)
        if search:
            qs = qs.filter(title__icontains=search)
        return qs
    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
    def update(self, request, *args, **kwargs):
        if not request.user.is_staff:
            raise PermissionDenied("Only support staff can update a ticket.")
        return super().update(request, *args, **kwargs)
    def partial_update(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)
    @decorators.action(detail=True, methods=["post"])
    def comments(self, request, pk=None):
        ticket = self.get_object()
        serializer = CommentCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        comment = TicketComment.objects.create(ticket=ticket, author=request.user, message=serializer.validated_data["message"])
        return response.Response(CommentSerializer(comment).data, status=status.HTTP_201_CREATED)
    @decorators.action(detail=False, methods=["get"], permission_classes=[permissions.IsAdminUser])
    def dashboard(self, request):
        counts = Ticket.objects.values("status").annotate(total=Count("id"))
        return response.Response({"total": Ticket.objects.count(), "by_status": {item["status"]: item["total"] for item in counts}, "unassigned": Ticket.objects.filter(assigned_to__isnull=True).exclude(status__in=["resolved", "closed"]).count()})
