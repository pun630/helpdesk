from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from .models import Ticket
User = get_user_model()

class TicketPermissionTests(APITestCase):
    def setUp(self):
        self.owner = User.objects.create_user(username="requester", password="strong-pass-1")
        self.other = User.objects.create_user(username="other", password="strong-pass-1")
        self.staff = User.objects.create_superuser(username="support", email="support@example.test", password="strong-pass-1")
        self.ticket = Ticket.objects.create(owner=self.owner, title="VPN not connecting", description="Client shows an error.")
    def test_user_sees_only_own_tickets(self):
        self.client.force_authenticate(self.other)
        response = self.client.get("/api/tickets/")
        self.assertEqual(response.data, [])
    def test_only_staff_can_change_ticket_status(self):
        self.client.force_authenticate(self.owner)
        denied = self.client.patch(f"/api/tickets/{self.ticket.id}/", {"status": "resolved"}, format="json")
        self.assertEqual(denied.status_code, 403)
        self.client.force_authenticate(self.staff)
        allowed = self.client.patch(f"/api/tickets/{self.ticket.id}/", {"status": "in_progress"}, format="json")
        self.assertEqual(allowed.status_code, 200)
    def test_staff_reply_is_saved_in_ticket_history(self):
        self.client.force_authenticate(self.staff)
        response = self.client.post(f"/api/tickets/{self.ticket.id}/comments/", {"message": "We are checking your access."}, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(self.ticket.comments.count(), 1)
