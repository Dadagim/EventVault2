from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import ValidationError
from django.db import transaction
from django.db.models import F
from decimal import Decimal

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


class BookingView(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_superuser or user.is_staff:
            return Booking.objects.all()
        else:
            return Booking.objects.filter(user=user).order_by('-created_at')

    def create(self, request, *args, **kwargs):
        serializer = CreateBookingSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        with transaction.atomic():
            total = Decimal("0.00")
            booking = Booking.objects.create(user=request.user, event=serializer.validated_data['event'])

            for item in serializer.validated_data['items']:
                tier = item['tier']
                quantity = item['quantity']

                if quantity > tier.quantity:
                    raise ValidationError('Not enough tickets left')

                TicketTiers.objects.filter(id=tier.id).update(quantity=F('quantity') - quantity)

                BookingItems.objects.create(booking=booking,
                                            tier=tier,
                                            quantity=quantity,
                                            price_at_time=tier.price)
                total += quantity * tier.price

            booking.total = total
            booking.status = 'confirmed'
            booking.save(update_fields=['total', 'status'])

            return Response(BookingSerializer(booking).data, status=status.HTTP_201_CREATED)








