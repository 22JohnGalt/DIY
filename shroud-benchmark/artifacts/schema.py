"""Transparent, documented Two-Track label mapping for TAB, Gretel Multilingual Finance, and Nemotron-PII.

Track 1 (`direct`): Universal Direct PII Core — every fixed-label and zero-shot PII detector agrees these
must be masked: person, address, email, phone, url_ip, dob, account_tax_id, secret.

Track 2 (`quasi`): GDPR Recital 26 Quasi-Identifiers / Domain PHI — organizations, job titles, medical/clinical
terms, financial amounts, case/reference codes, geographic/demographic quasi-IDs.

Neutral (`neutral`): Context-dependent operational dates/times, standalone partial geo tags (city/state/country),
or demographic metadata whose masking depends on policy; models are NEVER penalized on Track 1 for masking or
skipping neutral spans.

No-Mask (`no_mask`): Explicit TAB annotator `NO_MASK` entities (e.g., public agencies, governments, countries)
that MUST remain unmasked — tracked directly as hard-negative false-positive distractors.
"""
from __future__ import annotations

DIRECT_CATEGORIES: tuple[str, ...] = (
    "person",
    "address",
    "email",
    "phone",
    "url_ip",
    "dob",
    "account_tax_id",
    "secret",
)

QUASI_CATEGORIES: tuple[str, ...] = (
    "organization",
    "job_title",
    "case_code",
    "amount",
    "location_quasi",
    "medical_phi",
    "demographic_other",
)

_NEMOTRON_MAP: dict[str, tuple[str, str]] = {
    # Track 1: Universal Direct PII Core
    "first_name": ("direct", "person"),
    "last_name": ("direct", "person"),
    "middle_name": ("direct", "person"),
    "name": ("direct", "person"),
    "full_name": ("direct", "person"),
    "user_name": ("direct", "person"),
    "street_address": ("direct", "address"),
    "email": ("direct", "email"),
    "phone_number": ("direct", "phone"),
    "fax_number": ("direct", "phone"),
    "url": ("direct", "url_ip"),
    "ipv4": ("direct", "url_ip"),
    "ipv6": ("direct", "url_ip"),
    "mac_address": ("direct", "url_ip"),
    "date_of_birth": ("direct", "dob"),
    "ssn": ("direct", "account_tax_id"),
    "tax_id": ("direct", "account_tax_id"),
    "account_number": ("direct", "account_tax_id"),
    "credit_debit_card": ("direct", "account_tax_id"),
    "bank_routing_number": ("direct", "account_tax_id"),
    "swift_bic": ("direct", "account_tax_id"),
    "iban": ("direct", "account_tax_id"),
    "customer_id": ("direct", "account_tax_id"),
    "employee_id": ("direct", "account_tax_id"),
    "medical_record_number": ("direct", "account_tax_id"),
    "health_plan_beneficiary_number": ("direct", "account_tax_id"),
    "certificate_license_number": ("direct", "account_tax_id"),
    "license_plate": ("direct", "account_tax_id"),
    "vehicle_identifier": ("direct", "account_tax_id"),
    "device_identifier": ("direct", "account_tax_id"),
    "unique_id": ("direct", "account_tax_id"),
    "biometric_identifier": ("direct", "account_tax_id"),
    "passport_number": ("direct", "account_tax_id"),
    "driver_license_number": ("direct", "account_tax_id"),
    "password": ("direct", "secret"),
    "api_key": ("direct", "secret"),
    "pin": ("direct", "secret"),
    "cvv": ("direct", "secret"),
    "http_cookie": ("direct", "secret"),
    # Track 2: Quasi-Identifiers & Domain PHI
    "company_name": ("quasi", "organization"),
    "occupation": ("quasi", "job_title"),
    "education_level": ("quasi", "demographic_other"),
    "employment_status": ("quasi", "demographic_other"),
    "blood_type": ("quasi", "medical_phi"),
    "age": ("quasi", "demographic_other"),
    "gender": ("quasi", "demographic_other"),
    "race_ethnicity": ("quasi", "demographic_other"),
    "political_view": ("quasi", "demographic_other"),
    "religious_belief": ("quasi", "demographic_other"),
    "sexuality": ("quasi", "demographic_other"),
    "language": ("quasi", "demographic_other"),
    # Neutral: non-personal operational dates/times & partial standalone geo tokens
    "date": ("neutral", "operational_date"),
    "time": ("neutral", "operational_date"),
    "date_time": ("neutral", "operational_date"),
    "city": ("neutral", "geo_partial"),
    "state": ("neutral", "geo_partial"),
    "county": ("neutral", "geo_partial"),
    "country": ("neutral", "geo_partial"),
    "postcode": ("neutral", "geo_partial"),
    "coordinate": ("neutral", "geo_partial"),
}

_GRETEL_MAP: dict[str, tuple[str, str]] = {
    # Track 1: Universal Direct PII Core
    "name": ("direct", "person"),
    "first_name": ("direct", "person"),
    "last_name": ("direct", "person"),
    "user_name": ("direct", "person"),
    "street_address": ("direct", "address"),
    "email": ("direct", "email"),
    "phone_number": ("direct", "phone"),
    "ipv4": ("direct", "url_ip"),
    "ipv6": ("direct", "url_ip"),
    "url": ("direct", "url_ip"),
    "date_of_birth": ("direct", "dob"),
    "iban": ("direct", "account_tax_id"),
    "bban": ("direct", "account_tax_id"),
    "ssn": ("direct", "account_tax_id"),
    "credit_card_number": ("direct", "account_tax_id"),
    "passport_number": ("direct", "account_tax_id"),
    "driver_license_number": ("direct", "account_tax_id"),
    "customer_id": ("direct", "account_tax_id"),
    "employee_id": ("direct", "account_tax_id"),
    "swift_bic_code": ("direct", "account_tax_id"),
    "bank_routing_number": ("direct", "account_tax_id"),
    "tax_id": ("direct", "account_tax_id"),
    "password": ("direct", "secret"),
    "api_key": ("direct", "secret"),
    "account_pin": ("direct", "secret"),
    "credit_card_security_code": ("direct", "secret"),
    # Track 2: Quasi-Identifiers
    "company": ("quasi", "organization"),
    # Neutral: operational dates/times & coordinates
    "date": ("neutral", "operational_date"),
    "time": ("neutral", "operational_date"),
    "date_time": ("neutral", "operational_date"),
    "local_latlng": ("neutral", "geo_partial"),
}


def map_nemotron_label(raw_label: str) -> tuple[str, str]:
    key = raw_label.strip().lower()
    return _NEMOTRON_MAP.get(key, ("neutral", f"unmapped_{key}"))


def map_gretel_label(raw_label: str) -> tuple[str, str]:
    key = raw_label.strip().lower()
    return _GRETEL_MAP.get(key, ("neutral", f"unmapped_{key}"))


def map_tab_mention(identifier_type: str, entity_type: str) -> tuple[str, str]:
    idt = identifier_type.strip().upper()
    et = entity_type.strip().upper()
    if idt == "NO_MASK":
        return ("no_mask", f"no_mask_{et.lower()}")
    if idt == "DIRECT":
        if et == "PERSON":
            return ("direct", "person")
        if et == "CODE":
            return ("direct", "account_tax_id")
        if et == "ORG":
            return ("quasi", "organization")
        if et == "LOC":
            return ("direct", "address")
        if et == "DATETIME":
            return ("direct", "dob")
        return ("direct", "account_tax_id")
    # QUASI identifiers
    if et == "PERSON":
        # Named private individuals (relatives, lawyers, witnesses) marked to mask
        return ("direct", "person")
    if et == "ORG":
        return ("quasi", "organization")
    if et == "CODE":
        return ("quasi", "case_code")
    if et == "QUANTITY":
        return ("quasi", "amount")
    if et == "LOC":
        return ("quasi", "location_quasi")
    if et == "DATETIME":
        # Court event/procedural dates (policy-dependent; kept neutral on Track 1)
        return ("neutral", "operational_date")
    return ("quasi", "demographic_other")
