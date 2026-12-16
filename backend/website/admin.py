import csv

from django.contrib import admin
from django.http import HttpResponse

from .models import (
    BlogCategory, BlogPost, CaseStudy, CaseStudyPhoto, Enquiry, Institution, Service, Stat, StudentSignup,
)


# ---------------------------------------------------------------- shared actions

def set_status(status):
    def action(modeladmin, request, queryset):
        updated = queryset.update(status=status)
        modeladmin.message_user(request, f"{updated} marked as {status}.")
    action.short_description = f"Mark selected as {status}"
    action.__name__ = f"mark_{status}"
    return action


def export_csv(modeladmin, request, queryset):
    fields = [f.name for f in queryset.model._meta.fields]
    response = HttpResponse(content_type="text/csv")
    response["Content-Disposition"] = f'attachment; filename="{queryset.model._meta.model_name}.csv"'
    writer = csv.writer(response)
    writer.writerow(fields)
    for obj in queryset:
        writer.writerow([getattr(obj, f) for f in fields])
    return response


export_csv.short_description = "Export selected to CSV"

STATUS_ACTIONS = [set_status("reviewed"), set_status("contacted"), set_status("closed"), export_csv]


# ---------------------------------------------------------------- submissions

@admin.register(StudentSignup)
class StudentSignupAdmin(admin.ModelAdmin):
    list_display = ["full_name", "institution_display", "programme", "interests", "phone", "status", "created_at"]
    list_filter = ["status", "institution", "created_at"]
    search_fields = ["full_name", "email", "phone", "institution__name", "institution_other", "programme"]
    list_editable = ["status"]
    readonly_fields = ["created_at"]
    actions = STATUS_ACTIONS
    date_hierarchy = "created_at"

    @admin.display(description="Institution")
    def institution_display(self, obj):
        return obj.institution_display


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ["name", "company", "email", "country", "status", "created_at"]
    list_filter = ["status", "country", "created_at"]
    search_fields = ["name", "company", "email", "message"]
    list_editable = ["status"]
    readonly_fields = ["created_at"]
    actions = STATUS_ACTIONS
    date_hierarchy = "created_at"


# ---------------------------------------------------------------- content

@admin.register(Stat)
class StatAdmin(admin.ModelAdmin):
    list_display = ["value", "label", "show_on_home", "order"]
    list_editable = ["show_on_home", "order"]


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ["title", "is_published", "order"]
    list_editable = ["is_published", "order"]
    prepopulated_fields = {"slug": ["title"]}


@admin.register(Institution)
class InstitutionAdmin(admin.ModelAdmin):
    list_display = ["name", "city", "has_active_group"]
    list_editable = ["has_active_group"]
    search_fields = ["name", "city"]


class CaseStudyPhotoInline(admin.TabularInline):
    model = CaseStudyPhoto
    extra = 1


@admin.register(CaseStudy)
class CaseStudyAdmin(admin.ModelAdmin):
    list_display = ["title", "client", "category", "is_featured", "is_published", "order"]
    list_editable = ["is_featured", "is_published", "order"]
    list_filter = ["category", "is_featured", "is_published"]
    search_fields = ["title", "client"]
    prepopulated_fields = {"slug": ["title"]}
    inlines = [CaseStudyPhotoInline]


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    prepopulated_fields = {"slug": ["name"]}


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ["title", "category", "status", "published_at"]
    list_filter = ["status", "category"]
    search_fields = ["title", "body"]
    prepopulated_fields = {"slug": ["title"]}
    date_hierarchy = "published_at"
