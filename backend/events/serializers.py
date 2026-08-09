from rest_framework import serializers

from .models import Event, TicketTiers, Venue
from users.serializers import UserSerializer

class VenueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Venue
        fields = ['id', 'name', 'city', 'image']


class TicketTierSerializer(serializers.ModelSerializer):
    class Meta:
        model = TicketTiers
        fields = ['id', 'name', 'price']
    
class EventSerializer(serializers.ModelSerializer):
    venue = VenueSerializer(read_only=True)
    organizer = UserSerializer(read_only=True)
    ticket_tiers = TicketTierSerializer(many=True, read_only=True)
    class Meta:

        model = Event
        fields = ['id', 'name', 'slug', 'event_type', 'status', 'start_time', 'end_time', 'banner', 'description', 'venue', 'organizer', 'ticket_tiers']

