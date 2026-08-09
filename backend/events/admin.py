from django.contrib import admin
from .models import Venue, Event, TicketTiers, Booking, BookingItems, Review

admin.site.register([Venue, Event, TicketTiers, Booking, BookingItems, Review])