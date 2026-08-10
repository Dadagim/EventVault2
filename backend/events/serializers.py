from time import process_time

from rest_framework import serializers

from users.models import User
from .models import Event, TicketTiers, Venue, BookingItems, Booking
from users.serializers import UserSerializer

class VenueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Venue
        fields = ['id', 'name', 'city', 'image']


class TicketTierSerializer(serializers.ModelSerializer):
    class Meta:
        model = TicketTiers
        fields = ['id', 'name', 'price', 'quantity']
    
class EventSerializer(serializers.ModelSerializer):
    venue = VenueSerializer(read_only=True)
    organizer = UserSerializer(read_only=True)
    ticket_tiers = TicketTierSerializer(many=True, read_only=True)
    class Meta:

        model = Event
        fields = ['id', 'name', 'slug', 'event_type', 'status', 'start_time', 'end_time', 'banner', 'description', 'venue', 'organizer', 'ticket_tiers']


class BookingItemSerializer(serializers.ModelSerializer):
    tier = TicketTierSerializer(read_only=True)

    class Meta:
        model = BookingItems
        fields = ['id', 'tier', 'quantity', 'price_at_time']


class BookingSerializer(serializers.ModelSerializer):
    event = EventSerializer(read_only=True)
    user = UserSerializer(read_only=True)
    items = BookingItemSerializer(many=True, read_only=True)

    class Meta:
        model = Booking
        fields = ['id', 'status', 'total', 'event', 'user', 'items', 'created_at']
        extra_kwargs = {'total': {'read_only': True}}


class ItemInputSerializer(serializers.Serializer):
    tier = serializers.PrimaryKeyRelatedField(queryset=TicketTiers.objects.all())
    quantity = serializers.IntegerField(min_value=1)


class CreateBookingSerializer(serializers.Serializer):
    event = serializers.PrimaryKeyRelatedField(queryset=Event.objects.all())
    items = ItemInputSerializer(many=True)

