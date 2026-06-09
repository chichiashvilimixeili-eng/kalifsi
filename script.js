<!DOCTYPE html>
<html lang="ka">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>აკადემია კალიფსი • CALYPSO ACADEMY</title>
    <style>
        :root {
            --bg-color: #fcfcfc;
            --text-color: #1a1a1a;
            --border-color: rgba(0, 0, 0, 0.07);
            --card-border: #2d3436;
            --secondary-text: #636e72;
            --accent: #000;
        }

        [data-theme="dark"] {
            --bg-color: #0f0f0f;
            --text-color: #f1f1f1;
            --border-color: rgba(255, 255, 255, 0.04);
            --card-border: #f1f1f1;
            --secondary-text: #a0a0a0;
        }

        body {
            background-color: var(--bg-color);
            color: var(--text-color);
            margin: 0;
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            transition: background-color 0.5s ease;
        }

        #matrix {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: -2;
            opacity: 0.05;
        }

        nav {
            width: 100%; padding: 20px 0; border-bottom: 1px solid var(--border-color);
            text-align: center; letter-spacing: 2px; font-size: 0.8rem; font-weight: bold;
            background: var(--bg-color); position: sticky; top: 0; z-index: 100;
        }

        .theme-toggle {
            position: fixed; top: 15px; right: 20px; cursor: pointer;
            padding: 5px 10px; border: 1px solid var(--card-border);
            background: var(--bg-color); color: var(--text-color); font-size: 0.7rem; z-index: 101;
        }

        header { text-align: center; margin: 80px 0; padding: 0 20px; }
        header h1 { font-size: clamp(2.5rem, 10vw, 5rem); margin: 0; text-transform: uppercase; letter-spacing: -2px; }

        .container { width: 90%; max-width: 1100px; margin-bottom: 80px; }
        .section-title {
            text-align: center; text-transform: uppercase; letter-spacing: 5px;
            margin-bottom: 40px; font-size: 1rem; border-bottom: 1px solid var(--card-border);
            padding-bottom: 15px; font-weight: bold;
        }

        /* Grid Styles */
        .grid-container {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 25px;
        }
        .card {
            border: 1px solid var(--card-border);
            background: var(--bg-color); transition: 0.4s; cursor: pointer;
            overflow: hidden;
        }
        .card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
        .card img { width: 100%; height: 200px; object-fit: cover; filter: grayscale(100%); transition: 0.5s; }
        .card:hover img { filter: grayscale(0%); }

        /* Table Styles */
        .course-table {
            width: 100%; border-collapse: collapse; margin-top: 20px;
            font-size: 0.9rem; text-align: left;
        }
        .course-table th, .course-table td {
            padding: 15px; border: 1px solid var(--border-color);
        }
        .course-table th { background: var(--text-color); color: var(--bg-color); text-transform: uppercase; }

        /* Founders Styles */
        .founder-item { text-align: center; padding: 20px; }
        .founder-img {
            width: 150px; height: 150px; border-radius: 50%; 
            border: 2px solid var(--card-border); filter: grayscale(100%);
            margin-bottom: 15px; object-fit: cover;
        }

        .reveal { opacity: 0; transition: 0.8s all ease; transform: translateY(20px); }
        .reveal.active { opacity: 1; transform: translateY(0); }

        .btn { background: var(--text-color); color: var(--bg-color); border: none; padding: 15px; cursor: pointer; width: 100%; font-weight: bold; text-transform: uppercase; }
        footer { padding: 50px; text-align: center; border-top: 1px solid var(--border-color); width: 100%; }
    </style>
</head>
<body>
    <canvas id="matrix"></canvas>
    <button class="theme-toggle" onclick="toggleTheme()">DARK / LIGHT</button>
    <nav>ACADEMY CALYPSO • EST. 2026</nav>

    <header>
        <h1>CALYPSO</h1>
        <p>არაფორმალური განათლების ახალი სტანდარტი.</p>
    </header>

    <div class="container reveal">
        <div class="section-title">აკადემიური პროგრამები</div>
        <div class="grid-container">
            <div class="card">
                <img src="https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&w=800" alt="UI/UX">
                <div style="padding:20px;"><h3>UI/UX DESIGN</h3><p>ინტერფეისების დაპროექტება.</p></div>
            </div>
            <div class="card">
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800" alt="Web">
                <div style="padding:20px;"><h3>WEB DEV</h3><p>სრული ციკლის დეველოპმენტი.</p></div>
            </div>
            <div class="card">
                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800" alt="Cyber">
                <div style="padding:20px;"><h3>CYBER SECURITY</h3><p>ციფრული თავდაცვა.</p></div>
            </div>
        </div>
    </div>

    <div class="container reveal">
        <div class="section-title">კურსების შედარება</div>
        <div style="overflow-x: auto;">
            <table class="course-table">
                <thead>
                    <tr>
                        <th>კურსი</th>
                        <th>ხანგრძლივობა</th>
                        <th>სირთულე</th>
                        <th>სტატუსი</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>UI/UX Design</td>
                        <td>3 თვე</td>
                        <td>საშუალო</td>
                        <td>მიღება ღიაა</td>
                    </tr>
                    <tr>
                        <td>Web Development</td>
                        <td>6 თვე</td>
                        <td>რთული</td>
                        <td>მალე</td>
                    </tr>
                    <tr>
                        <td>Cyber Security</td>
                        <td>4 თვე</td>
                        <td>რთული</td>
                        <td>მიღება ღიაა</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="container reveal">
        <div class="section-title">დამფუძნებლები</div>
        <div class="grid-container">
            <div class="founder-item">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300" class="founder-img" alt="Founder 1">
                <h3>გიორგი კალანდაძე</h3>
                <p>Creative Director</p>
            </div>
            <div class="founder-item">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300" class="founder-img" alt="Founder 2">
                <h3>ელენე მეტრეველი</h3>
                <p>Lead Developer</p>
            </div>
        </div>
    </div>

    <footer>
        <p>© 2026 ACADEMY CALYPSO. ALL RIGHTS RESERVED.</p>
    </footer>

    <script>
        function toggleTheme() {
            const b = document.body;
            b.getAttribute('data-theme') === 'dark' ? b.removeAttribute('data-theme') : b.setAttribute('data-theme', 'dark');
        }

        function reveal() {
            var reveals = document.querySelectorAll(".reveal");
            for (var i = 0; i < reveals.length; i++) {
                var windowHeight = window.innerHeight;
                var elementTop = reveals[i].getBoundingClientRect().top;
                if (elementTop < windowHeight - 100) reveals[i].classList.add("active");
            }
        }
        window.addEventListener("scroll", reveal);
        reveal();

        const canvas = document.getElementById('matrix');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const letters = "01";
        const fontSize = 16;
        const columns = canvas.width