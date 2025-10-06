# Movie API Qo'llanma

Bu qo'llanma Movie API'dan qanday foydalanishni ko'rsatadi. API orqali kino ma'lumotlarini boshqarish mumkin.

## 🚀 Server ishga tushirish

```bash
npm start
# yoki
node server.js
```

Server `http://localhost:3000` da ishga tushadi (PORT o'zgaruvchisiga qarab).

## 📋 Ma'lumotlar strukturasi

Har bir kino quyidagi ma'lumotlarga ega:

```json
{
  "id": 1,
  "nom": "Kino nomi",
  "photo": "https://example.com/image.jpg",
  "link": "https://example.com/movie-link",
  "sharh": "Kino haqida qisqa sharh",
  "created_at": "2024-01-01 12:00:00",
  "updated_at": "2024-01-01 12:00:00"
}
```

## 🎬 API Endpointlari

### 1. Barcha kinolarni olish (GET)

**URL:** `GET /api/movies`

**JavaScript misoli:**
```javascript
fetch('http://localhost:3000/api/movies')
  .then(response => response.json())
  .then(data => {
    console.log('Kinolar:', data.data);
  })
  .catch(error => console.error('Xatolik:', error));
```

**Javob:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "nom": "Avatar",
      "photo": "https://example.com/avatar.jpg",
      "link": "https://example.com/avatar",
      "sharh": "Fantastic film",
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

### 2. ID bo'yicha kino olish (GET)

**URL:** `GET /api/movies/:id`

**JavaScript misoli:**
```javascript
const movieId = 1;
fetch(`http://localhost:3000/api/movies/${movieId}`)
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      console.log('Kino:', data.data);
    } else {
      console.log('Kino topilmadi');
    }
  });
```

### 3. Yangi kino qo'shish (POST) - Faqat Admin

**URL:** `POST /api/movies`

**JavaScript misoli:**
```javascript
const newMovie = {
  nom: "Yangi Kino",
  photo: "https://example.com/new-movie.jpg",
  link: "https://example.com/new-movie",
  sharh: "Bu yangi kino haqida"
};

fetch('http://localhost:3000/api/movies', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(newMovie)
})
.then(response => response.json())
.then(data => {
  if (data.success) {
    console.log('Kino qo\'shildi:', data.data);
  } else {
    console.error('Xatolik:', data.message);
  }
});
```

**LocalStorage dan ma'lumot olish misoli:**
```javascript
// LocalStorage dan ma'lumotlarni olish
const nom = localStorage.getItem('nom');
const photo = localStorage.getItem('photo');
const link = localStorage.getItem('link');
const sharh = localStorage.getItem('sharh');

// API ga yuborish
const movieData = { nom, photo, link, sharh };

fetch('http://localhost:3000/api/movies', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(movieData)
})
.then(response => response.json())
.then(data => console.log('Natija:', data));
```

### 4. Kinoni yangilash (PUT) - Faqat Admin

**URL:** `PUT /api/movies/:id`

**JavaScript misoli:**
```javascript
const movieId = 1;
const updatedMovie = {
  nom: "Yangilangan nom",
  photo: "https://example.com/updated.jpg",
  link: "https://example.com/updated",
  sharh: "Yangilangan sharh"
};

fetch(`http://localhost:3000/api/movies/${movieId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(updatedMovie)
})
.then(response => response.json())
.then(data => {
  if (data.success) {
    console.log('Kino yangilandi:', data.data);
  } else {
    console.error('Xatolik:', data.message);
  }
});
```

### 5. Kinoni o'chirish (DELETE) - Faqat Admin

**URL:** `DELETE /api/movies/:id`

**JavaScript misoli:**
```javascript
const movieId = 1;

fetch(`http://localhost:3000/api/movies/${movieId}`, {
  method: 'DELETE'
})
.then(response => response.json())
.then(data => {
  if (data.success) {
    console.log('Kino o\'chirildi');
  } else {
    console.error('Xatolik:', data.message);
  }
});
```

## 🌐 Frontend HTML misoli

```html
<!DOCTYPE html>
<html>
<head>
    <title>Movie App</title>
</head>
<body>
    <div id="movies"></div>
    
    <!-- Kino qo'shish formi -->
    <form id="movieForm">
        <input type="text" id="nom" placeholder="Kino nomi" required>
        <input type="url" id="photo" placeholder="Rasm URL">
        <input type="url" id="link" placeholder="Kino havolasi">
        <textarea id="sharh" placeholder="Sharh"></textarea>
        <button type="submit">Kino qo'shish</button>
    </form>

    <script>
        // Barcha kinolarni ko'rsatish
        function loadMovies() {
            fetch('http://localhost:3000/api/movies')
                .then(response => response.json())
                .then(data => {
                    const moviesDiv = document.getElementById('movies');
                    moviesDiv.innerHTML = '';
                    
                    data.data.forEach(movie => {
                        moviesDiv.innerHTML += `
                            <div>
                                <h3>${movie.nom}</h3>
                                <img src="${movie.photo}" width="200">
                                <p>${movie.sharh}</p>
                                <a href="${movie.link}" target="_blank">Ko'rish</a>
                                <button onclick="deleteMovie(${movie.id})">O'chirish</button>
                            </div>
                        `;
                    });
                });
        }

        // Kino qo'shish
        document.getElementById('movieForm').onsubmit = function(e) {
            e.preventDefault();
            
            const movieData = {
                nom: document.getElementById('nom').value,
                photo: document.getElementById('photo').value,
                link: document.getElementById('link').value,
                sharh: document.getElementById('sharh').value
            };

            fetch('http://localhost:3000/api/movies', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(movieData)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Kino qo\'shildi!');
                    loadMovies(); // Ro'yxatni yangilash
                    document.getElementById('movieForm').reset();
                } else {
                    alert('Xatolik: ' + data.message);
                }
            });
        };

        // Kino o'chirish
        function deleteMovie(id) {
            if (confirm('Kinoni o\'chirishga ishonchingiz komilmi?')) {
                fetch(`http://localhost:3000/api/movies/${id}`, {
                    method: 'DELETE'
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        alert('Kino o\'chirildi!');
                        loadMovies(); // Ro'yxatni yangilash
                    } else {
                        alert('Xatolik: ' + data.message);
                    }
                });
            }
        }

        // Sahifa yuklanganda kinolarni ko'rsatish
        loadMovies();
    </script>
</body>
</html>
```

## ⚠️ Xatoliklar

### 400 - Bad Request
```json
{
  "success": false,
  "message": "Kino nomi bo'sh bo'lmasligi kerak"
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Kino topilmadi"
}
```

### 500 - Server Error
```json
{
  "success": false,
  "message": "Server xatoligi",
  "error": "Database connection failed"
}
```

## 🔒 Admin huquqlari

Hozircha admin tekshiruvi yo'q, lekin keyinchalik qo'shish uchun controller fayllarida comment qilingan kodlar mavjud:

```javascript
// Admin tekshirish
if (req.user.role !== 'admin') {
    return res.status(403).json({
        success: false,
        message: "Faqat admin kino qo'sha oladi"
    });
}
```

## 🗄️ Database

SQLite database ishlatiladi va `movies` jadvali avtomatik yaratiladi. Jadval strukturasi:

```sql
CREATE TABLE movies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    photo TEXT,
    link TEXT,
    sharh TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 📝 Eslatmalar

1. **CORS** - Barcha domenlardan so'rovlarga ruxsat berilgan
2. **Validatsiya** - Faqat `nom` maydoni majburiy
3. **Ma'lumotlar** - `photo`, `link`, `sharh` ixtiyoriy
4. **Vaqt** - Yaratilish va yangilanish vaqti avtomatik qo'shiladi