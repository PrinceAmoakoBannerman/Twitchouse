from rest_framework import generics, mixins, viewsets
from rest_framework.throttling import ScopedRateThrottle

from .models import BlogCategory, BlogPost, CaseStudy, Enquiry, Institution, Service, Stat, StudentSignup
from . import serializers as s


class StatList(generics.ListAPIView):
    serializer_class = s.StatSerializer
    queryset = Stat.objects.filter(show_on_home=True)
    pagination_class = None


class ServiceList(generics.ListAPIView):
    serializer_class = s.ServiceSerializer
    queryset = Service.objects.filter(is_published=True)
    pagination_class = None


class InstitutionList(generics.ListAPIView):
    serializer_class = s.InstitutionSerializer
    queryset = Institution.objects.filter(has_active_group=True)
    pagination_class = None


class CaseStudyViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"

    def get_queryset(self):
        qs = CaseStudy.objects.filter(is_published=True).prefetch_related("photos")
        if self.request.query_params.get("featured"):
            qs = qs.filter(is_featured=True)
        return qs

    def get_serializer_class(self):
        return s.CaseStudyDetailSerializer if self.action == "retrieve" else s.CaseStudyListSerializer


class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"

    def get_queryset(self):
        qs = BlogPost.objects.filter(status=BlogPost.PUBLISHED).select_related("category")
        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category__slug=category)
        return qs

    def get_serializer_class(self):
        return s.BlogPostDetailSerializer if self.action == "retrieve" else s.BlogPostListSerializer


class BlogCategoryList(generics.ListAPIView):
    serializer_class = s.BlogCategorySerializer
    queryset = BlogCategory.objects.all()
    pagination_class = None


class FormCreate(mixins.CreateModelMixin, viewsets.GenericViewSet):
    """Create-only endpoints: visitors can submit, never read submissions back."""
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "forms"


class StudentSignupCreate(FormCreate):
    serializer_class = s.StudentSignupSerializer
    queryset = StudentSignup.objects.none()


class EnquiryCreate(FormCreate):
    serializer_class = s.EnquirySerializer
    queryset = Enquiry.objects.none()
