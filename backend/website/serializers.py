from rest_framework import serializers

from .models import (
    BlogCategory, BlogPost, CaseStudy, CaseStudyPhoto, Enquiry, Institution, Service, Stat, StudentSignup,
)


class StatSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stat
        fields = ["value", "label"]


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ["title", "slug", "summary", "description", "icon"]


class InstitutionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Institution
        fields = ["id", "name", "city"]


class CaseStudyPhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model = CaseStudyPhoto
        fields = ["image", "caption"]


class CaseStudyListSerializer(serializers.ModelSerializer):
    class Meta:
        model = CaseStudy
        fields = ["title", "slug", "client", "category", "result", "cover_image", "date"]


class CaseStudyDetailSerializer(serializers.ModelSerializer):
    photos = CaseStudyPhotoSerializer(many=True, read_only=True)

    class Meta:
        model = CaseStudy
        fields = ["title", "slug", "client", "category", "challenge", "activity", "result", "cover_image", "date", "photos"]


class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogCategory
        fields = ["name", "slug"]


class BlogPostListSerializer(serializers.ModelSerializer):
    category = BlogCategorySerializer(read_only=True)

    class Meta:
        model = BlogPost
        fields = ["title", "slug", "category", "excerpt", "cover_image", "author_name", "published_at"]


class BlogPostDetailSerializer(BlogPostListSerializer):
    class Meta(BlogPostListSerializer.Meta):
        fields = BlogPostListSerializer.Meta.fields + ["body", "meta_description"]


class HoneypotMixin(serializers.Serializer):
    """Hidden 'website' field: real people leave it empty, bots tend to fill it."""
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Spam detected.")
        return value

    def create(self, validated_data):
        validated_data.pop("website", None)
        return super().create(validated_data)

    def to_representation(self, instance):
        # Never echo personal details back; just confirm receipt.
        return {"ok": True}


class StudentSignupSerializer(HoneypotMixin, serializers.ModelSerializer):
    interests = serializers.ListField(
        child=serializers.ChoiceField(choices=StudentSignup.INTERESTS), required=False, allow_empty=True
    )

    class Meta:
        model = StudentSignup
        fields = [
            "full_name", "email", "phone", "institution", "institution_other",
            "programme", "interests", "social_handle", "consent", "website",
        ]

    def validate_consent(self, value):
        if not value:
            raise serializers.ValidationError("Please agree to the privacy notice.")
        return value

    def validate(self, attrs):
        if not attrs.get("institution") and not attrs.get("institution_other"):
            raise serializers.ValidationError({"institution": "Please choose or type your institution."})
        attrs["interests"] = ", ".join(attrs.get("interests", []))
        return attrs


class EnquirySerializer(HoneypotMixin, serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ["name", "company", "email", "phone", "country", "message", "consent", "website"]

    def validate_consent(self, value):
        if not value:
            raise serializers.ValidationError("Please agree to the privacy notice.")
        return value
