# Allergies Component (HIPAA-Safe Frontend)

## Overview
The `Allergies` component displays and optionally edits a patient’s allergy information.  
Because allergy data is **Protected Health Information (PHI)**, this component is intended to be used **only within a HIPAA-compliant system**.

This component follows frontend best practices to **reduce HIPAA risk**, but **HIPAA compliance depends on the entire application stack**, not this file alone.

---

## HIPAA-Oriented Design Decisions
This component is designed with the following safeguards in mind:

- ✅ PHI is **not stored in Redux**
- ✅ PHI is kept only in **local component state**
- ✅ Data is **fetched on demand**
- ✅ Explicit **role-based access control (RBAC)** is required
- ✅ Read-only behavior unless edit permissions are granted
- ✅ Backend audit logging is expected for all PHI access

---

## Required Application Capabilities
To use this component safely, your application **must provide**:

- Secure authentication (e.g. `useAuth`)
- Permission checks:
  - `PATIENT_ALLERGIES_READ`
  - `PATIENT_ALLERGIES_WRITE`
- Secure API endpoints (HTTPS + authenticated)
- Backend audit logging that records:
  - User ID
  - Patient ID
  - Action (read/write)
  - Timestamp
  - Previous and updated values (for edits)

---

## Security Rules
### Do NOT:
- Store PHI in Redux
- Persist PHI to `localStorage` or `sessionStorage`
- Enable Redux DevTools in production
- Log PHI to the console or error tracking tools
- Render this component without access checks

### Always:
- Enforce least-privilege access
- Encrypt data in transit and at rest
- Clear in-memory PHI on logout
- Maintain complete audit logs

---

## HIPAA Disclaimer
This component **does not make an application HIPAA compliant by itself**.  
HIPAA compliance also requires administrative, legal, and infrastructure safeguards, including signed Business Associate Agreements (BAAs) with all relevant vendors.
