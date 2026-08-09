from rest_framework import generics, permissions
from .models import Venue, Event, Booking, BookingItems, TicketTiers
from .serializers import *


class VenueList(generics.ListAPIView):
    serializer_class = VenueSerializer
    queryset = Venue.objects.all()


class VenueDetail(generics.RetrieveAPIView):
    serializer_class = VenueSerializer
    queryset = Venue.objects.all()


class EventList(generics.ListAPIView):
    serializer_class = EventSerializer
    queryset = Event.objects.all()
    permission_classes = [permissions.AllowAny]


class EventDetail(generics.RetrieveAPIView):
    serializer_class = EventSerializer
    queryset = Event.objects.all()
    permission_classes = [permissions.AllowAny]

    
