# ILYNYAS Tours and Travels — Website + Backend + MongoDB

Yeh project ab full-stack hai:
- `public/index.html` — website (frontend)
- `public/admin.html` — inquiries dekhne/download karne ka dashboard
- `server.js` — backend (Node.js + Express)
- MongoDB — form ka data yahin save hota hai

Contact form ab submit hote hi database me save hoga, aur tu `admin.html` se
saari inquiries dekh/export kar sakega (CSV file me — Excel me khul jayegi).

---

## STEP 1: MongoDB Atlas (Free Database) Setup

1. https://www.mongodb.com/cloud/atlas/register par jaake free account banao.
2. "Build a Database" → **M0 Free** cluster select karo → koi bhi region choose
   karo (Mumbai/Singapore paas rahega) → Create.
3. **Database Access** (left menu) → naya user banao → username/password set karo
   (yaad rakhna, baad me chahiye hoga).
4. **Network Access** (left menu) → "Add IP Address" → **Allow Access from
   Anywhere** (0.0.0.0/0) select karo → Confirm.
5. **Database → Connect** button dabao → "Drivers" choose karo → connection
   string copy karo. Kuch aisa dikhega:
   ```
   mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. `<password>` ki jagah apna actual password daalo, aur `.net/` ke baad
   `ilynyas` daal do (database ka naam), jaise:
   ```
   mongodb+srv://username:mypass123@cluster0.xxxxx.mongodb.net/ilynyas?retryWrites=true&w=majority
   ```
   Yahi tera `MONGODB_URI` hai.

---

## STEP 2: Backend Deploy Karo (Render.com — Free)

1. Yeh poora project folder GitHub par ek naye repository me upload karo
   (GitHub.com → New Repository → files upload, ya `git push` karo).
2. https://render.com par free signup karo (credit card nahi chahiye).
3. Dashboard → **New +** → **Web Service** → apna GitHub repo connect karo.
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. **Environment Variables** add karo (yahi sabse zaroori step hai):
   - `MONGODB_URI` = (Step 1 wali connection string)
   - `ADMIN_KEY` = koi bhi secret word jo sirf tujhe pata ho (jaise `ilynyas2026secure`)
6. **Create Web Service** dabao. 2-3 minute me deploy ho jayega aur ek live
   link milega, jaise:
   ```
   https://ilynyas-tours.onrender.com
   ```

Bas — yehi tera live website link hai jo pura duniya me kahin se bhi khulega.

> Note: Free plan me site 15 min tak koi na khole to "so" jaati hai, next
> visitor aane par 30-60 second me phir jaag jaati hai. Chhoti business site
> ke liye yeh bilkul normal aur theek hai.

---

## STEP 3: Apni Inquiries Dekhna

Apni website ke link ke aage `/admin.html` laga do, jaise:
```
https://ilynyas-tours.onrender.com/admin.html
```
Wahan apna `ADMIN_KEY` (jo Step 2 me set kiya tha) daal ke "Load Inquiries"
dabao — saari form submissions table me dikhengi, aur "Download as CSV"
dabake Excel file me export bhi kar sakta hai.

---

## Local Par Test Karna (Optional)

Agar apne computer par pehle test karna chahta hai:

```bash
npm install
cp .env.example .env
# .env file me apna MONGODB_URI aur ADMIN_KEY daal do
npm start
```
Fir browser me `http://localhost:3000` khol lo.

---

## Files Overview

```
ilynyas-project/
├── server.js          → backend server + API routes
├── package.json        → dependencies list
├── .env.example         → environment variables ka template
├── public/
│   ├── index.html        → main website
│   └── admin.html         → inquiries dashboard
```
