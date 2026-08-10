from users.models import User
from django.db import models


class Venue(models.Model):
    '''
        id          bigint PK
        name        varchar
        address     varchar
        city        varchar
        capacity    int
        image       varchar (file path)
        description text NULL
        created_at  datetime
'''
    class CityChoices(models.TextChoices):
            ADDIS_ABABA = 'Addis Ababa', 'Addis Ababa'
            ADAMA = 'Adama', 'Adama'
            HAWASSA = 'Hawassa', 'Hawassa'
            BAHIR_DAR = 'Bahir Dar', 'Bahir Dar'
            GONDAR = 'Gondar', 'Gondar'
            MEKELLE = 'Mekelle', 'Mekelle'
            DIRE_DAWA = 'Dire Dawa', 'Dire Dawa'
            DESSIE = 'Dessie', 'Dessie'
            JIMMA = 'Jimma', 'Jimma'
            BISHOFTU = 'Bishoftu', 'Bishoftu'
            SHASHAMANE = 'Shashamane', 'Shashamane'
            ARBA_MINCH = 'Arba Minch', 'Arba Minch'
            HOSAENA = 'Hosaena', 'Hosaena'
            JIJIGA = 'Jijiga', 'Jijiga'
            NEKEMTE = 'Nekemte', 'Nekemte'
            DEBRE_BIRHAN = 'Debre Birhan', 'Debre Birhan'
            DEBRE_MARKOS = 'Debre Markos', 'Debre Markos'
            ASELLA = 'Asella', 'Asella'
            AMBO = 'Ambo', 'Ambo'
            HARAR = 'Harar', 'Harar'


    name = models.CharField(max_length=255)
    address = models.CharField(max_length=255)
    city = models.CharField(max_length=50, choices=CityChoices.choices)
    capacity = models.IntegerField()
    image = models.ImageField(upload_to='venue_images/', blank=True, null=True)
    description = models.TextField(blank=True, null=True)


class Event(models.Model):
    STATUS = [('active', 'Active'), ('closed', 'Closed'), ('cancelled', 'Cancelled')]
    class EventTypeChoices(models.TextChoices):
        CONCERT = 'Concert', 'Concert & Music'
        FESTIVAL = 'Festival', 'Festival & Cultural'
        CONFERENCE = 'Conference', 'Conference & Seminar'
        WORKSHOP = 'Workshop', 'Workshop & Training'
        SPORTS = 'Sports', 'Sports & Fitness'
        THEATER = 'Theater', 'Theater & Arts'
        EXHIBITION = 'Exhibition', 'Exhibition & Trade Show'
        PARTY = 'Party', 'Party & Nightlife'
        NETWORKING = 'Networking', 'Networking & Business'
        TECH = 'Tech', 'Hackathon & Tech Meetup'
        CHARITY = 'Charity', 'Charity & Cause'
        OTHER = 'Other', 'Other'
    # Your model fields
    name = models.CharField(max_length=255)
    venue = models.ForeignKey(Venue, on_delete=models.CASCADE)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(null=True, blank=True)
    event_type = models.CharField(max_length=50, choices=EventTypeChoices.choices)
    status = models.CharField(max_length=20, choices=STATUS, default='active')
    organizer = models.ForeignKey('users.User', on_delete=models.CASCADE, related_name='organized_events')
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    banner = models.ImageField(upload_to='event_banners/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            from django.utils.text import slugify
            self.slug = slugify(self.name)

        super().save(*args, **kwargs)



class TicketTiers(models.Model):
    name = models.CharField(max_length=50)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    event = models.ForeignKey(Event, related_name='ticket_tiers', on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=0)

    def __str__(self):
         return f'{self.name} - {self.price} of {self.event}'


class Booking(models.Model):
    BOOKING_STATUS = [
         ('pending', 'Pending'), ('confirmed', 'Confirmed'), ('cancelled', 'Cancelled')
    ]

    status = models.CharField(max_length=50, choices=BOOKING_STATUS, default='pending')
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    user = models.ForeignKey(User, related_name='bookings', on_delete=models.CASCADE)
    event = models.ForeignKey(Event, related_name='bookings', on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)



    def __str__(self):
         return f'{self.user} booking on {self.event} with {self.total}'


class BookingItems(models.Model):
    booking = models.ForeignKey(Booking, related_name='items', on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()
    price_at_time = models.DecimalField(max_digits=10, decimal_places=2)
    tier = models.ForeignKey(TicketTiers, on_delete=models.CASCADE, related_name='booking_items')


    def __str__(self):
        return f'{self.quantity} x {self.tier.name}'

class Review(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews')
    rating = models.PositiveIntegerField()
    comment = models.TextField(null=True, blank=True)
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='reviews')

    
    class Meta:
        unique_together = ('user', 'event')

    def __str__(self):
        return f'{self.user.email} rated {self.event.name} {self.rating}'




 