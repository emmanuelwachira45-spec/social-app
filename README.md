<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SocialConnect | Live Interactive Feed</title>
    <style>
        :root { --bg: #f0f2f5; --card: #ffffff; --blue: #1877f2; --text: #1c1e21; --sub: #65676b; --green: #42b72a; --orange: #f7b924; --purple: #8e44ad; }
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', sans-serif; }
        body { background: var(--bg); color: var(--text); padding-bottom: 50px; }

        .navbar { background: var(--card); padding: 12px 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.08); position: sticky; top: 0; z-index: 100; }
        .main { max-width: 1200px; margin: 20px auto; display: grid; grid-template-columns: 280px 1fr 320px; gap: 20px; padding: 0 15px; }
        .card { background: var(--card); border-radius: 10px; padding: 15px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); margin-bottom: 15px; }

        /* Avatars */
        .avatar { background: #444; border-radius: 50%; background-size: cover; background-position: center; display: inline-block; }
        .av-lg { width: 80px; height: 80px; border: 4px solid white; margin-top: -40px; }
        .av-sm { width: 32px; height: 32px; vertical-align: middle; }
        .profile-header { background: var(--blue); height: 70px; border-radius: 10px 10px 0 0; }

        /* Actions */
        .action-bar { display: flex; justify-content: space-around; border-top: 1px solid #f0f2f5; margin-top: 10px; padding-top: 5px; }
        .action-btn { background: none; border: none; color: var(--sub); cursor: pointer; font-weight: 600; padding: 10px; flex: 1; border-radius: 6px; }
        .liked { color: var(--blue) !important; font-weight: bold; }
        
        /* Interactive Comment Section */
        .comment-section { border-top: 1px solid #f0f2f5; margin-top: 10px; padding-top: 10px; display: none; }
        .comment-list { max-height: 200px; overflow-y: auto; margin-bottom: 10px; }
        .comment-bubble { background: #f0f2f5; padding: 8px 12px; border-radius: 15px; margin-bottom: 6px; font-size: 13px; position: relative; }
        
        .c-input-wrapper { display: flex; align-items: center; background: #f0f2f5; padding: 5px 12px; border-radius: 20px; gap: 10px; }
        .c-input { flex: 1; border: none; background: transparent; padding: 8px 0; outline: none; font-size: 13px; }
        .btn-send-comment { color: var(--blue); font-weight: bold; cursor: pointer; font-size: 12px; border: none; background: none; }

        /* Charts */
        .bar-bg { width: 100%; background: #eee; height: 8px; border-radius: 4px; overflow: hidden; margin: 5px 0 12px; }
        .bar-fill { height: 100%; background: var(--blue); transition: width 0.8s ease; }

        .btn-post { background: var(--blue); color: white; border: none; padding: 12px; border-radius: 6px; width: 100%; margin-top: 10px; font-weight: bold; cursor: pointer; }
        textarea { width: 100%; height: 60px; border: none; background: #f0f2f5; border-radius: 8px; padding: 12px; resize: none; outline: none; font-size: 14px; }
        .typing-status { font-size: 11px; color: var(--blue); height: 16px; margin-bottom: 4px; font-style: italic; }
    </style>
</head>
<body>

    <nav class="navbar">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center;">
            <h2 style="color: var(--blue);">SocialConnect</h2>
            <div id="active-count" style="font-size: 12px; background: #e7f3ff; color: var(--blue); padding: 4px 10px; border-radius: 15px; font-weight: bold;">4 Members Active</div>
        </div>
    </nav>

    <div class="main">
        <aside>
            <div class="card" style="padding: 0; text-align: center;">
                <div class="profile-header"></div>
                <label for="profile-upload" style="cursor: pointer; display: inline-block;">
                    <div class="avatar av-lg" id="profile-display" style="background-image: url('https://via.placeholder.com/80');"></div>
                </label>
                <input type="file" id="profile-upload" accept="image/*" style="display: none;" onchange="updateProfilePhoto(this)">
                
                <div style="padding: 15px;">
                    <h3>Richard</h3>
                    <p style="font-size: 10px; color: var(--blue); cursor: pointer;">Tap photo to change</p>
                    <p style="font-size: 12px; color: var(--sub); margin-top: 5px;">Member since 2026</p>
                </div>
            </div>
        </aside>

        <section>
            <div class="card">
                <div class="typing-status" id="global-typing"></div>
                <textarea id="post-text" placeholder="Share an update to trigger the network..."></textarea>
                <button class="btn-post" onclick="createUserPost()">Post to Feed</button>
            </div>
            <div id="feed-container"></div>
        </section>

        <aside>
            <div class="card">
                <h4 style="font-size: 13px; color: var(--sub); margin-bottom: 15px; text-transform: uppercase;">Real-time Metrics</h4>
                <div id="peer-charts">
                    <div><small>Sarah J.</small><div class="bar-bg"><div id="bar-sarah" class="bar-fill" style="width: 55%;"></div></div></div>
                    <div><small>David C.</small><div class="bar-bg"><div id="bar-david" class="bar-fill" style="width: 40%; background: var(--orange);"></div></div></div>
                    <div><small>Elena R.</small><div class="bar-bg"><div id="bar-elena" class="bar-fill" style="width: 75%; background: var(--purple);"></div></div></div>
                    <div><strong>Your Engagement</strong><div class="bar-bg"><div id="bar-user" class="bar-fill" style="width: 15%; background: var(--green);"></div></div></div>
                </div>
            </div>
        </aside>
    </div>

    <script>
        const members = [
            { name: "Sarah Jenkins", posts: ["Analyzing the new dataset. Results are surprising!", "Anyone up for a quick sync?"], replies: ["Spot on!", "I was just thinking that.", "Wait, really?"] },
            { name: "David Chen", posts: ["Finally finished the 2026 Roadmap.", "The network performance is peaking right now."], replies: ["Great point, Richard.", "Interesting perspective.", "Let's discuss this further."] },
            { name: "Elena Rodriguez", posts: ["UI design is 90% psychology.", "Clean code is a love letter to the next dev."], replies: ["Exactly!", "Well said.", "I'd love to see a chart on that."] }
        ];

        let userImpact = 15;

        // --- NEW: Profile Photo Logic ---
        function updateProfilePhoto(input) {
            if (input.files && input.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    document.getElementById('profile-display').style.backgroundImage = `url('${e.target.result}')`;
                    updateCharts(20);
                };
                reader.readAsDataURL(input.files[0]);
            }
        }

        // --- Core Post Logic ---
        function createUserPost() {
            const txt = document.getElementById('post-text');
            if (!txt.value.trim()) return;
            renderPost("Richard", txt.value, true);
            txt.value = "";
            updateCharts(10);
            setTimeout(() => simulatePeerReaction(), 2500);
        }

        function renderPost(name, content, isUser) {
            const feed = document.getElementById('feed-container');
            const post = document.createElement('div');
            post.className = "card";
            post.innerHTML = `
                <div style="margin-bottom:10px;"><strong>${name}</strong> ${isUser ? '<span style="color:var(--sub); font-weight:normal; font-size:11px;">(You)</span>' : ''}</div>
                <p style="margin-bottom:12px; line-height:1.4;">${content}</p>
                <div class="action-bar">
                    <button class="action-btn" onclick="toggleLike(this)">👍 Like</button>
                    <button class="action-btn" onclick="toggleCommentBox(this)">💬 Comment</button>
                </div>
                <div class="comment-section">
                    <div class="comment-list"></div>
                    <div class="c-input-wrapper">
                        <input type="text" class="c-input" placeholder="Write a comment..." onkeypress="handleEnter(event, this)">
                        <button class="btn-send-comment" onclick="sendUserComment(this)">SEND</button>
                    </div>
                </div>
            `;
            feed.prepend(post);
        }

        // --- Comment Logic ---
        function toggleCommentBox(btn) {
            const section = btn.closest('.card').querySelector('.comment-section');
            section.style.display = (section.style.display === 'block') ? 'none' : 'block';
            if(section.style.display === 'block') section.querySelector('.c-input').focus();
        }

        function handleEnter(e, input) {
            if (e.key === 'Enter') sendUserComment(input.nextElementSibling);
        }

        function sendUserComment(btn) {
            const input = btn.previousElementSibling;
            if (!input.value.trim()) return;
            addCommentToUI(btn.closest('.comment-section').querySelector('.comment-list'), "Richard", input.value);
            input.value = "";
            updateCharts(5);
            setTimeout(() => simulatePeerReaction(), 2000);
        }

        function addCommentToUI(list, name, text) {
            const comment = document.createElement('div');
            comment.className = "comment-bubble";
            comment.innerHTML = `<strong>${name}</strong> ${text}`;
            list.appendChild(comment);
            list.scrollTop = list.scrollHeight;
        }

        // --- Interaction & Simulation ---
        function toggleLike(btn) {
            btn.classList.toggle('liked');
            btn.innerHTML = btn.classList.contains('liked') ? "❤️ Liked" : "👍 Like";
            updateCharts(2);
        }

        function updateCharts(boost) {
            userImpact = Math.min(userImpact + boost, 100);
            const userBar = document.getElementById('bar-user');
            if(userBar) userBar.style.width = userImpact + "%";
            
            ['sarah', 'david', 'elena'].forEach(id => {
                const el = document.getElementById(`bar-${id}`);
                if(el) {
                    const current = parseInt(el.style.width);
                    const jitter = Math.floor(Math.random() * 10) - 5;
                    el.style.width = Math.min(Math.max(current + jitter, 20), 95) + "%";
                }
            });
        }

        function simulatePeerReaction() {
            const targetPost = document.getElementById('feed-container').firstChild;
            if(!targetPost) return;

            const m = members[Math.floor(Math.random() * members.length)];
            const commSection = targetPost.querySelector('.comment-section');
            const list = commSection.querySelector('.comment-list');
            const status = document.getElementById('global-typing');
            
            if(status) status.innerText = `${m.name} is typing a reply...`;
            
            setTimeout(() => {
                if(status) status.innerText = "";
                commSection.style.display = "block";
                const replyText = m.replies[Math.floor(Math.random() * m.replies.length)];
                addCommentToUI(list, m.name, replyText);
            }, 1500);
        }

        setInterval(() => {
            if (Math.random() > 0.6) {
                const m = members[Math.floor(Math.random() * members.length)];
                renderPost(m.name, m.posts[Math.floor(Math.random() * m.posts.length)], false);
            }
        }, 15000);

        renderPost("Sarah Jenkins", "Welcome to the real-time feed, Richard! Try commenting on this post to see what happens.", false);
    </script>
</body>
</html>
