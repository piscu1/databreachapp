from celery import shared_task
from django.conf import settings
from django.core.mail import send_mail
from urllib.parse import quote
import requests
import logging

logger = logging.getLogger(__name__)

@shared_task
def check_single_email_now(email: str, user_email: str):
    encoded = quote(email)
    url = f"https://haveibeenpwned.com/api/v3/breachedaccount/{encoded}?truncateResponse=false"
    headers = {
        "hibp-api-key": "<add your api key here>",
        "user-agent": "DataBreachApp"
    }

    resp = requests.get(url, headers=headers, timeout=10)

    breaches = []
    if resp.status_code == 200:
        raw = resp.json()
        for b in raw:
            breaches.append({
                "Title": b.get("Title") or b.get("Name"),
                "Domain": b.get("Domain"),
                "Description": b.get("Description"),
                "Link": None, 
            })
    elif resp.status_code == 404:
        breaches = []
    else:
        raise Exception(f"HIBP API error: {resp.status_code}")

    if breaches:
        text_lines = [f"🔴 Adresa {email} A FOST COMPROMISĂ în următoarele breșe:\n"]
        for b in breaches:
            text_lines.append(f"- {b['Title']} – {b['Domain']}\n  {b['Description']}\n")
        plain_message = "\n".join(text_lines)

        # HTML
        html_parts = [
            f"<p>🔴 <strong>Adresa <em>{email}</em> a fost compromisă în următoarele breșe:</strong></p>",
            "<ul>"
        ]
        for b in breaches:
            html_parts.append(
                f"<li style='margin-bottom:1em;'>"
                f"<h4 style='margin:0.2em 0;'>{b['Title']} – {b['Domain']}</h4>"
                f"<div style='font-size:0.9em;color:#555;margin-top:0.3em;'>{b['Description']}</div>"
                "</li>"
            )
        html_parts.append("</ul>")
        html_message = "\n".join(html_parts)

    else:
        plain_message = f"✅ Adresa {email} NU a fost găsită în nicio breșă de date cunoscută."
        html_message = (
            f"<p style='color:green;'>✅ <strong>Adresa <em>{email}</em> nu apare în nicio breșă de date cunoscută.</strong></p>"
        )

    send_mail(
        subject=f"[PW Monitor] Raport verificare pentru {email}",
        message=plain_message,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user_email],
        fail_silently=False,
        html_message=html_message
    )


@shared_task
def check_monitored_emails():
    """Rulează periodic pentru toate intrările monitorizate."""
    from .models import MonitoredData
    for entry in MonitoredData.objects.select_related("user").all():
        check_single_email_now.delay(entry.email, entry.user.email)