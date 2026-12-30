# Security Specification — Shri Sanwariya Solar Solution

## 1. Data Invariants
1. **Enquiries (`/enquiries/{enquiryId}`)**:
   - Customer enquiries contain PII (`fullName`, `mobileNumber`, `cityLocation`, `message`).
   - Anyone (public visitor) may submit a new enquiry ONLY if `status == 'new'`, all required fields pass strict type/size/pattern validation, no shadow fields exist, and `createdAt == updatedAt == request.time`.
   - Reading (`get`/`list`), updating (`status` only), or deleting enquiries is strictly restricted to the verified administrator (`request.auth.token.email_verified == true && request.auth.token.email == 'chandu26160@gmail.com'`).
2. **Site Settings (`/site_settings/public`)**:
   - Single public configuration document holding verified business phone, WhatsApp number, email, street address, hours, and analytics IDs.
   - Public `get` allowed strictly for document ID `'public'`. `list` is denied.
   - Only the verified administrator may create, update, or delete this document.
3. **Reviews (`/reviews/{reviewId}`)**:
   - Verified customer testimonials curated by the business owner.
   - Public `get`/`list` allowed; only the verified administrator may create, update, or delete reviews.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. **Shadow Field Injection on Enquiry Create**: Extra key `isVerified: true` -> DENIED (`hasOnly`).
2. **Status Shortcutting on Enquiry Create**: Setting `status: 'closed'` on create -> DENIED (`status == 'new'`).
3. **Timestamp Spoofing on Enquiry Create**: Client-supplied past `createdAt` -> DENIED (`createdAt == request.time`).
4. **Invalid Mobile Pattern**: `mobileNumber: 'abc'` -> DENIED (`matches('^[0-9+\\-\\s]{10,15}$')`).
5. **Resource Poisoning via Oversized ID**: 200-character document ID -> DENIED (`isValidId`).
6. **Resource Poisoning via Oversized Message**: 5,000-character `message` -> DENIED (`size() <= 1000`).
7. **PII Leak via Unauthenticated Read**: Unauthenticated `get`/`list` on `/enquiries` -> DENIED (`isVerifiedAdmin()`).
8. **PII Leak via Non-Admin Authenticated Read**: Signed-in user with different email reading `/enquiries` -> DENIED.
9. **Email Spoofing Attack**: Token with admin email but `email_verified: false` -> DENIED (`email_verified == true`).
10. **Immutable Field Overwrite on Update**: Admin modifying `fullName` or `createdAt` on `/enquiries` -> DENIED (`affectedKeys().hasOnly(['status', 'updatedAt'])` and `createdAt == existing().createdAt`).
11. **Unauthorized Settings Mutation**: Visitor trying to overwrite `/site_settings/public` with attacker WhatsApp number -> DENIED (`isVerifiedAdmin()`).
12. **Fake Review Injection**: Unauthenticated or non-admin visitor creating a doc under `/reviews` -> DENIED (`isVerifiedAdmin()`).
