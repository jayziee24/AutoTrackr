# ⚡ Quick Test Checklist - Phase 2

A quick checklist for testing Phase 2 functionality.

---

## 🔐 Authentication (2 minutes)

- [ ] Log in with Google → Redirects to dashboard
- [ ] User profile icon appears in top right
- [ ] Click profile → See name/email and "Sign out"
- [ ] Sign out → Redirects to login
- [ ] Try accessing `/dashboard` while logged out → Redirects to login

---

## ➕ Add Application (1 minute)

- [ ] Click "Add Application"
- [ ] Fill form: Company, Position, Status
- [ ] Click "Add"
- [ ] **Application appears in table immediately**
- [ ] Dialog closes automatically

---

## 👀 View Applications (30 seconds)

- [ ] Applications display in table
- [ ] See: Company, Position, Status, Date
- [ ] Search works (type in search box)
- [ ] Counts are correct (Total, Applied, etc.)

---

## 🗑️ Delete Application (30 seconds)

- [ ] Click trash icon on an application
- [ ] **Application disappears immediately**
- [ ] Counts update correctly

---

## 🔄 Refresh Test (30 seconds)

- [ ] Add an application
- [ ] Refresh page (F5)
- [ ] Application still there ✅
- [ ] Still logged in ✅

---

## 🔍 Network Test (1 minute)

- [ ] Open DevTools (F12) → Network tab
- [ ] Navigate to dashboard
- [ ] Check `/api/applications` request:
  - Status: `200` ✅ (not `401`)
  - Response: Has `applications` array ✅
- [ ] Add application
- [ ] Check POST request:
  - Status: `200` or `201` ✅
  - Response: Has created application ✅

---

## ✅ All Good?

If all checked:
- ✅ **Phase 2 is complete!**
- ✅ Ready for Phase 3

If any failed:
- Check browser console for errors
- See `PHASE2_TESTING_GUIDE.md` for detailed troubleshooting

---

**Quick Status:** ✅ All Tests Pass / ❌ Issues Found

