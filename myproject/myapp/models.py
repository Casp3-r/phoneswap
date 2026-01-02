from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.utils import timezone

# ==================== TRACKING MODELS ====================

class UserActivity(models.Model):
    """Track every important action users take"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name='activities')
    activity_type = models.CharField(max_length=100)  # 'valuation', 'login', 'page_view', etc.
    details = models.JSONField(default=dict)  # Store any extra data
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'User Activities'
        indexes = [
            models.Index(fields=['user', 'created_at']),
            models.Index(fields=['activity_type', 'created_at']),
        ]
    
    def __str__(self):
        username = self.user.username if self.user else 'Anonymous'
        return f"{username} - {self.activity_type} - {self.created_at.strftime('%Y-%m-%d %H:%M')}"


class UserProfile(models.Model):
    """Extended user data"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    last_activity = models.DateTimeField(auto_now=True)
    total_valuations = models.IntegerField(default=0)
    last_valuation = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-last_activity']
    
    def __str__(self):
        return f"{self.user.username}'s Profile"
    
    @property
    def is_active_user(self):
        """User active in last 30 days"""
        thirty_days_ago = timezone.now() - timezone.timedelta(days=30)
        return self.last_activity >= thirty_days_ago
    
    @property
    def user_status(self):
        """Get user status label"""
        if self.total_valuations == 0:
            return 'New'
        elif self.total_valuations > 10:
            return 'Power User'
        elif self.total_valuations > 0:
            return 'Active'
        else:
            return 'Inactive'


class Seller(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="seller_profile")
    name = models.CharField(max_length=100)
    logo = models.ImageField(upload_to="sellers/logos/", blank=True, null=True)
    whatsapp = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    
class ChatRoom(models.Model):
    vendor = models.ForeignKey(User, related_name="vendor_chats", on_delete=models.CASCADE)
    customer = models.ForeignKey(User, related_name="customer_chats", on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    last_message_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('vendor', 'customer')  # prevent duplicates
        ordering = ['-last_message_at']

    def __str__(self):
        return f"Chat between {self.vendor.username} and {self.customer.username}"


class Message(models.Model):
    chatroom = models.ForeignKey(ChatRoom, related_name="messages", on_delete=models.CASCADE)
    sender = models.ForeignKey(User, on_delete=models.CASCADE)
    text = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['timestamp']

    def __str__(self):
        return f"Message from {self.sender.username} at {self.timestamp}"


class Valuation(models.Model):
    """Track each valuation completed - YOUR EXISTING MODEL"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='valuations', null=True, blank=True)
    brand = models.CharField(max_length=50)
    model = models.CharField(max_length=50)
    storage = models.CharField(max_length=20)
    battery_health = models.IntegerField(default=100)
    issues = models.JSONField(default=list)
    base_value = models.DecimalField(max_digits=10, decimal_places=2)
    final_value = models.DecimalField(max_digits=10, decimal_places=2)
    health_data = models.JSONField(default=dict)
    improvement_tips = models.JSONField(default=list)
    score = models.IntegerField(default=0)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['user', 'created_at']),
            models.Index(fields=['brand', 'model']),
            models.Index(fields=['created_at']),
        ]
        verbose_name_plural = 'Valuations'
    
    def __str__(self):
        username = self.user.username if self.user else 'Anonymous'
        return f"{username} - {self.brand} {self.model} - ₦{self.final_value}"


class SwapCalculation(models.Model):
    """Store swap calculations - SIMPLE VERSION"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    session_id = models.CharField(max_length=255, null=True, blank=True)
    
    # Phone details
    current_brand = models.CharField(max_length=100)
    current_model = models.CharField(max_length=100)
    current_storage = models.CharField(max_length=50)
    current_value = models.DecimalField(max_digits=10, decimal_places=2)
    
    # Target
    target_price = models.DecimalField(max_digits=10, decimal_places=2)
    
    # Result
    swap_amount = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Swap: ₦{self.current_value} → ₦{self.target_price}"

class PopularPhoneTarget(models.Model):
    """Predefined phone targets - SIMPLE VERSION"""
    name = models.CharField(max_length=100)
    brand = models.CharField(max_length=50)
    average_price = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True)
    
    class Meta:
        ordering = ['name']
    
    def __str__(self):
        return f"{self.name} - ₦{self.average_price}"


# ==================== SIGNALS ====================

@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    """Create UserProfile when a new User is created"""
    if created:
        UserProfile.objects.create(user=instance)


@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    """Save UserProfile when User is saved"""
    if hasattr(instance, 'profile'):
        instance.profile.save()
    else:
        # Create profile if it doesn't exist
        UserProfile.objects.get_or_create(user=instance)


@receiver(post_save, sender=Valuation)
def update_user_valuation_count(sender, instance, created, **kwargs):
    """Update user's valuation count when a new valuation is created"""
    if created and instance.user:
        try:
            profile = instance.user.profile
            profile.total_valuations += 1
            profile.last_valuation = instance.created_at
            profile.save()
        except UserProfile.DoesNotExist:
            # Create profile if it doesn't exist
            UserProfile.objects.create(
                user=instance.user,
                total_valuations=1,
                last_valuation=instance.created_at
            )