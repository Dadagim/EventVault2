from django.urls import path
from .views import VenueList, VenueDetail, EventList, EventDetail, BookingView

urlpatterns = [
    path('events/', EventList.as_view()),
    path('events/<int:pk>/', EventDetail.as_view()),
    path('venues/', VenueList.as_view()),
    path('venues/<int:pk>/', VenueDetail.as_view()),
    path('booking/', BookingView.as_view()),
]
