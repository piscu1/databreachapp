from django.core.management.base import BaseCommand
from django_celery_beat.models import PeriodicTask, IntervalSchedule
import json

class Command(BaseCommand):
    help = 'Configurează taskul periodic pentru verificare emailuri monitorizate zilnic'

    def handle(self, *args, **kwargs):
        schedule, _ = IntervalSchedule.objects.get_or_create(
            every=24,
            period=IntervalSchedule.HOURS
        )

        task_name = 'Verificare emailuri monitorizate zilnic'

        if not PeriodicTask.objects.filter(name=task_name).exists():
            PeriodicTask.objects.create(
                interval=schedule,
                name=task_name,
                task='backend.tasks.check_monitored_emails',
                args=json.dumps([]),
            )
            self.stdout.write(self.style.SUCCESS(f"✅ Taskul '{task_name}' a fost creat."))
        else:
            self.stdout.write(self.style.WARNING(f"⚠️ Taskul '{task_name}' există deja."))
