from django.db import models
from django.utils import timezone


class Ordered(models.Model):
    order = models.PositiveIntegerField(default=0, help_text="Lower numbers show first.")

    class Meta:
        abstract = True
        ordering = ["order", "id"]


# ---------------------------------------------------------------- content

class Stat(Ordered):
    """Headline numbers, e.g. '20+' tertiary institutions. Editable by the team."""
    value = models.CharField(max_length=20, help_text="e.g. 20+ or 5,000+")
    label = models.CharField(max_length=80)
    show_on_home = models.BooleanField(default=True)

    class Meta(Ordered.Meta):
        verbose_name = "headline number"

    def __str__(self):
        return f"{self.value} {self.label}"


class Service(Ordered):
    ICONS = [
        ("bolt", "Lightning bolt"), ("campus", "Graduation cap"), ("megaphone", "Megaphone"),
        ("bag", "Shopping bag"), ("phone", "Mobile phone"), ("pen", "Pen"),
        ("target", "Target"), ("camera", "Camera"),
    ]
    title = models.CharField(max_length=120)
    slug = models.SlugField(unique=True)
    summary = models.CharField(max_length=240, help_text="One or two sentences for cards.")
    description = models.TextField(blank=True, help_text="Longer text for the Services page.")
    icon = models.CharField(max_length=20, choices=ICONS, default="bolt")
    is_published = models.BooleanField(default=True)

    def __str__(self):
        return self.title


class Institution(Ordered):
    name = models.CharField(max_length=160, unique=True)
    city = models.CharField(max_length=80, blank=True)
    has_active_group = models.BooleanField(
        default=True, help_text="Show on the Campus Network page as part of the network."
    )

    class Meta(Ordered.Meta):
        ordering = ["name"]

    def __str__(self):
        return self.name


class CaseStudy(Ordered):
    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True)
    client = models.CharField(max_length=120)
    category = models.CharField(max_length=80, help_text="e.g. Campus activation, Corporate event")
    challenge = models.TextField(blank=True)
    activity = models.TextField(blank=True, help_text="What Twitchouse did.")
    result = models.TextField(blank=True, help_text="Outcome or headline numbers.")
    cover_image = models.ImageField(upload_to="case-studies/", blank=True)
    is_featured = models.BooleanField(default=False, help_text="Show on the homepage.")
    is_published = models.BooleanField(default=True)
    date = models.DateField(null=True, blank=True)

    class Meta(Ordered.Meta):
        verbose_name_plural = "case studies"

    def __str__(self):
        return f"{self.title} ({self.client})"


class CaseStudyPhoto(Ordered):
    case_study = models.ForeignKey(CaseStudy, related_name="photos", on_delete=models.CASCADE)
    image = models.ImageField(upload_to="case-studies/gallery/")
    caption = models.CharField(max_length=160, blank=True)


class BlogCategory(models.Model):
    name = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(unique=True)

    class Meta:
        ordering = ["name"]
        verbose_name_plural = "blog categories"

    def __str__(self):
        return self.name


class BlogPost(models.Model):
    DRAFT, PUBLISHED = "draft", "published"
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    category = models.ForeignKey(BlogCategory, null=True, blank=True, on_delete=models.SET_NULL, related_name="posts")
    excerpt = models.CharField(max_length=300, blank=True)
    body = models.TextField(help_text="Separate paragraphs with a blank line.")
    cover_image = models.ImageField(upload_to="blog/", blank=True)
    author_name = models.CharField(max_length=80, blank=True)
    status = models.CharField(max_length=10, choices=[(DRAFT, "Draft"), (PUBLISHED, "Published")], default=DRAFT)
    published_at = models.DateTimeField(default=timezone.now)
    meta_description = models.CharField(max_length=160, blank=True, help_text="For search engines.")

    class Meta:
        ordering = ["-published_at"]

    def __str__(self):
        return self.title


# ---------------------------------------------------------------- submissions

STATUS_CHOICES = [
    ("new", "New"),
    ("reviewed", "Reviewed"),
    ("contacted", "Contacted"),
    ("closed", "Closed"),
]


class StudentSignup(models.Model):
    INTERESTS = ["Activations", "Events", "Content", "Ambassador"]

    full_name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField("phone (WhatsApp)", max_length=30)
    institution = models.ForeignKey(Institution, null=True, blank=True, on_delete=models.SET_NULL)
    institution_other = models.CharField("other institution", max_length=160, blank=True)
    programme = models.CharField("programme & level", max_length=160, blank=True)
    interests = models.CharField(max_length=200, blank=True, help_text="Comma separated")
    social_handle = models.CharField(max_length=80, blank=True)
    consent = models.BooleanField(default=False, help_text="Agreed to be contacted and to the privacy notice.")
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="new")
    team_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "student sign-up"

    def __str__(self):
        return f"{self.full_name} ({self.institution_display})"

    @property
    def institution_display(self):
        return self.institution.name if self.institution else (self.institution_other or "-")


class Enquiry(models.Model):
    name = models.CharField(max_length=120)
    company = models.CharField(max_length=160, blank=True)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    country = models.CharField(max_length=80, blank=True)
    message = models.TextField()
    consent = models.BooleanField(default=False)
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="new")
    team_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "proposal request / enquiry"
        verbose_name_plural = "proposal requests / enquiries"

    def __str__(self):
        return f"{self.name} - {self.company or 'no company'}"
