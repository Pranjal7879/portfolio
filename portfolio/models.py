from django.db import models

class ContactMessage(models.Model):
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=30, default='')
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_processed = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Contact Inquiry'
        verbose_name_plural = 'Contact Inquiries'

    def __str__(self):
        return f"{self.name} - {self.subject} ({self.created_at.strftime('%Y-%m-%d %H:%M')})"


class Project(models.Model):
    title = models.CharField(max_length=200)
    company = models.CharField(max_length=100)
    company_badge_class = models.CharField(max_length=50, default='company-cloud')
    domain = models.CharField(max_length=100)
    summary = models.TextField()
    features = models.JSONField(default=list, help_text="List of feature bullet points")
    tech_stack = models.JSONField(default=list, help_text="List of technology tags")
    highlight_stat = models.CharField(max_length=100)
    category_label = models.CharField(max_length=100)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f"{self.title} ({self.company})"
