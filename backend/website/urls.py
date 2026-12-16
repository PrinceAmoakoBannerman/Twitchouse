from django.urls import include, path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("case-studies", views.CaseStudyViewSet, basename="case-study")
router.register("blog", views.BlogPostViewSet, basename="blog")
router.register("student-signups", views.StudentSignupCreate, basename="student-signup")
router.register("enquiries", views.EnquiryCreate, basename="enquiry")

urlpatterns = [
    path("stats/", views.StatList.as_view()),
    path("services/", views.ServiceList.as_view()),
    path("institutions/", views.InstitutionList.as_view()),
    path("blog-categories/", views.BlogCategoryList.as_view()),
    path("", include(router.urls)),
]
