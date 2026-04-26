<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SocialConnect | Live Interactive Feed</title>

    <style>
        :root {
            --bg: #f0f2f5;
            --card: #ffffff;
            --blue: #1877f2;
            --text: #1c1e21;
            --sub: #65676b;
            --green: #42b72a;
            --orange: #f7b924;
            --purple: #8e44ad;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', sans-serif;
        }

        body {
            background: var(--bg);
            color: var(--text);
            padding-bottom: 50px;
        }

        .navbar {
            background: var(--card);
            padding: 12px 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.08);
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .main {
            max-width: 1200px;
            margin: 20px auto;
            display: grid;
            grid-template-columns: 280px 1fr 320px;
            gap: 20px;
            padding: 0 15px;
        }

        .card {
            background: var(--card);
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            margin-bottom: 15px;
        }

        /* Avatars */
        .avatar {
            background: #444;
            border-radius: 50%;
            background-size: cover;
            background-position: center;
            display: inline-cover;
        }

        .av-lg {
            width: 80px;
            height: 80px;
            border: 4px solid white;
            margin-top: -40px;
        }

        .av-sm {
            width: 32px;
            height: 32px;
            vertical-align: middle;
        }

        .profile-header {
            background: var(--blue);
            height: 70px;
            border-radius: 10px 10px 0 0;
        }

        /* Actions */
        .action-bar {
            display: flex;
            justify-content: space-around;
            border-top: 1px solid #f0f2f5;
            margin-top: 10px;
            padding-top: 5px;
        }

        .action-btn {
            background: none;
            border: none;
            color: var(--sub);
            cursor: pointer;
            font-weight: 600;
            padding: 10px;
            flex: 1;
            border-radius: 6px;
        }

        .liked {
            color: var(--blue) !important;
            font-weight: bold;
        }

        /* Interactive Comment Section */
        .comment-section {
            border-top: 1px solid #f0f2f5;
            margin-top: 10px;
            padding-top: 10px;
            display: none;
        }

        .comment-list {
            max-height: 200px;
            overflow-y: auto;
            margin-bottom: 10px;
        }

        .comment-bubble {
            background: #f0f2f5;
            padding: 8px 12px;
            border-radius: 15px;
            margin-bottom: 6px;
            font-size: 13px;
        }

        .c-input-wrapper {
            display: flex;
            align-items: center;
            background: #f0f2f5;
            padding: 5px 12px;
            border-radius: 20px;
            gap: 10px;
        }

        .c-input {
            flex: 1;
            border: none;
            background: transparent;
            padding: 8px 0;
            outline: none;
            font-size: 13px;
        }

        .btn-send-comment {
            color: var(--blue);
            font-weight: bold;
            cursor: pointer;
            font-size: 12px;
            border: none;
            background: none;
        }

        /* Charts */
        .bar-bg {
            width: 100%;
            background: #eee;
            height: 8px;
            border-radius: 4px;
            overflow: hidden;
            margin: 5px 0 12px;
        }

        .bar-fill {
            height: 100%;
            background: var(--blue);
            transition: width 0.8s ease;
        }

        .btn-post {
            background: var(--blue);
            color: white;
            border: none;
            padding: 12px;
            border-radius: 6px;
            width: 100%;
            margin-top: 10px;
            font-weight: bold;
            cursor: pointer;
        }

        textarea {
            width: 100%;
            height: 60px;
            border: none;
            background: #f0f2f5;
            border-radius: 8px;
            padding: 12px;
            resize: none;
            outline: none;
            font-size: 14px;
        }

        .typing-status {
            font-size: 11px;
            color: var(--blue);
            height: 16px;
            margin-bottom: 4px;
            font-style: italic;
        }
    </style>
</head>

<body>

    <div class="navbar">SocialConnect</div>

    <div class="main">
        <div class="card">Left Sidebar</div>
        <div class="card">Feed Content</div>
        <div class="card">Right Sidebar</div>
    </div>

</body>
</html>