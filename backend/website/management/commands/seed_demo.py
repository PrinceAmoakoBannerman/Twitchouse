"""Load starter content so the website isn't empty on first run.

Usage: python manage.py seed_demo
Safe to run more than once: it only creates what is missing.
Everything here can be edited or deleted in the admin dashboard.
"""
from django.core.management.base import BaseCommand

from website.models import BlogCategory, CaseStudy, Service, Stat

STATS = [
    ("20+", "tertiary institutions"),
    ("5,000+", "students in our network"),
    ("10+", "years of impact"),
]

SERVICES = [
    ("Experiential & Sales Activation", "experiential-sales-activation", "bolt",
     "Immersive consumer experiences that turn touchpoints into memorable moments and browsers into buyers."),
    ("Campus Marketing", "campus-marketing", "campus",
     "Activations run by our organised student groups in 20+ tertiary institutions, where young audiences live and learn."),
    ("Brand Activation & Management", "brand-activation-management", "megaphone",
     "End-to-end activations that put your product in the hands of the youth, with strategy, execution and results reporting."),
    ("Trade Merchandising", "trade-merchandising", "bag",
     "In-store and on-campus merchandising that keeps your brand visible at the point of purchase."),
    ("Digital Marketing", "digital-marketing", "phone",
     "Social-first campaigns built for Africa's mobile-first youth, from content strategy to paid media."),
    ("Strategy & Creative", "strategy-creative", "pen",
     "Insight-led strategy, creative design and production that give every campaign a sharp idea and a strong look."),
]

CASE_STUDIES = [
    ("Indomie U13 Football League", "indomie-u13-football-league", "Indomie", "Sports activation"),
    ("MoMo@15 National Stakeholder Dinner & Awards", "momo-15-stakeholder-dinner-awards", "MTN Mobile Money", "Corporate event"),
    ("Ghana Stock Exchange Commercial Paper Launch", "gse-commercial-paper-launch", "Ghana Stock Exchange", "Launch event"),
]


class Command(BaseCommand):
    help = "Create starter content (stats, services, case studies, a blog category)."

    def handle(self, *args, **options):
        for i, (value, label) in enumerate(STATS):
            Stat.objects.get_or_create(label=label, defaults={"value": value, "order": i})

        for i, (title, slug, icon, summary) in enumerate(SERVICES):
            Service.objects.get_or_create(slug=slug, defaults={"title": title, "icon": icon, "summary": summary, "order": i})

        for i, (title, slug, client, category) in enumerate(CASE_STUDIES):
            CaseStudy.objects.get_or_create(slug=slug, defaults={
                "title": title, "client": client, "category": category,
                "is_featured": True, "order": i,
            })

        BlogCategory.objects.get_or_create(slug="news", defaults={"name": "News"})
        self.stdout.write(self.style.SUCCESS("Starter content is in place."))
