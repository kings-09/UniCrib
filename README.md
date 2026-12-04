
# Unicrib 🏠

A student accommodation web application that connects university students with landlords around Harare, providing a scam-free alternative to traditional accommodation agents.

🌐 **Live Demo:** [unicrib11.netlify.app](https://unicrib11.netlify.app)

---

## 📌 About The Project

Finding student accommodation in Harare can be stressful and risky due to untrustworthy agents. Unicrib solves this by connecting students directly with verified landlords, making the process safer, faster, and more transparent.

---

## ✨ Features

- Browse available student accommodation around Harare
- Direct connection between students and landlords
- No middlemen or agents
- Simple and easy to use interface

---

## 👥 Roles

| role_id | Role     | Capabilities                                |
|---------|----------|---------------------------------------------|
| 1       | Student  | Browse listings, book, pay                  |
| 2       | Landlord | Get verified, add and manage properties     |
| 3       | Admin    | Verify landlords, manage users and listings |

## 🔐 Environment Variables

Create a `.env.local` file in the project root:

```
REACT_APP_SUPABASE_URL=your-supabase-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> Frontend route guards are only a UX convenience. Access control is enforced
> by Supabase Row Level Security policies, which must be enabled on every table.

## 🛠️ Built With

- React (Create React App)
- Supabase (auth, database, storage)
- Leaflet / Google Maps
- JavaScript
- CSS
- Deployed with Netlify

---

## 🚀 Getting Started

To run this project locally:

```bash
git clone https://github.com/kings-09/unicrib.git
cd unicrib
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 👨‍💻 Developer
### Kingstone Levy Chandaengerwa
- GitHub: [@kings-09](https://github.com/kings-09)
- Email: [kinglevchanda@gmail.com](mailto:kinglevchanda@gmail.com)

### Praise-El Kachamakwara
- GitHub: [@Praise-ElKachamakwara](https://github.com/Praise-ElKachamakwara)
- Email: [praiseelkachaz@gmail.com](mailto:praiseelkachaz@gmail.com)
---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---
 
