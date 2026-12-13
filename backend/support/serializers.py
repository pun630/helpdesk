from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Ticket, TicketComment
User = get_user_model()

class CommentCreateSerializer(serializers.Serializer):
    message = serializers.CharField(max_length=2000, allow_blank=False, trim_whitespace=True)

class CommentSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source="author.username", read_only=True)
    is_staff = serializers.BooleanField(source="author.is_staff", read_only=True)
    class Meta:
        model = TicketComment
        fields = ("id", "author_name", "is_staff", "message", "created_at")
        read_only_fields = fields
class TicketSerializer(serializers.ModelSerializer):
    owner_name = serializers.CharField(source="owner.username", read_only=True)
    assigned_name = serializers.CharField(source="assigned_to.username", read_only=True, default=None)
    comments = CommentSerializer(many=True, read_only=True)
    class Meta:
        model = Ticket
        fields = ("id", "owner", "owner_name", "assigned_to", "assigned_name", "title", "description", "category", "priority", "status", "created_at", "updated_at", "comments")
        read_only_fields = ("id", "owner", "owner_name", "assigned_name", "created_at", "updated_at", "comments")
    def get_fields(self):
        fields = super().get_fields()
        request = self.context.get("request")
        if request and not request.user.is_staff:
            fields["status"].read_only = True
            fields["assigned_to"].read_only = True
        return fields
    def validate_assigned_to(self, value):
        if value and not value.is_staff:
            raise serializers.ValidationError("Assign tickets to a staff account.")
        return value
