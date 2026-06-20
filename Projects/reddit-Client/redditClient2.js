// Your JavaScript code will go here
        const form = document.getElementById('addSubredditForm');
        const input = document.getElementById('subredditInput');
        const lanesContainer = document.getElementById('lanesContainer');
        const errorMessage = document.getElementById('errorMessage');

        // Add event listener for form submission
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const subreddit = input.value.trim();
            
            if (subreddit) {
                await addSubredditLane(subreddit);
                input.value = '';
            }
        });

        async function addSubredditLane(subreddit) {
            // Hide empty state
            const emptyState = document.querySelector('.empty-state');
            if (emptyState) {
                emptyState.style.display = 'none';
            }

            // Create lane element
            const lane = createLaneElement(subreddit);
            lanesContainer.appendChild(lane);

            // Fetch posts
            await fetchSubredditPosts(subreddit, lane);
        }

        function createLaneElement(subreddit) {
            const lane = document.createElement('div');
            lane.className = 'lane';

            // create a search div element and
            lane.innerHTML = `
                <div class="lane-header">
                    <h2 class="lane-title">r/${subreddit}</h2>
                    <button class="remove-lane-btn" onclick="removeLane(this)">✕</button>
                </div>
                <div class="lane-content">
                    <div class="loading">
                        <div class="spinner"></div>
                        <p>Loading posts...</p>
                    </div>
                </div>
            `;
            return lane;
        }

        async function fetchSubredditPosts(subreddit, laneElement) {
            const laneContent = laneElement.querySelector('.lane-content');
            
            try {
                // const response = await fetch(`https://www.reddit.com/r/${subreddit}.json?limit=25`); // gives out an error because of the crs policy

                 // Using CORS proxy
                const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(`https://www.reddit.com/r/${subreddit}.json?limit=25`)}`)

                if (!response.ok) {
                    throw new Error('Subreddit not found');
                }

                const data = await response.json();
                const posts = data.data.children;

                // Clear loading state
                laneContent.innerHTML = '';

                // Display posts
                if (posts.length === 0) {
                    laneContent.innerHTML = '<p style="text-align: center; color: #818384;">No posts found</p>';
                    return;
                }

                posts.forEach(post => {
                    const postCard = createPostCard(post.data);
                    laneContent.appendChild(postCard);
                });

            } catch (error) {
                laneContent.innerHTML = '<p style="text-align: center; color: #ff4500;">Error loading subreddit</p>';
                showError(`Could not load r/${subreddit}. Please check the subreddit name.`);
                
                // Remove lane after 3 seconds if error
                setTimeout(() => {
                    laneElement.remove();
                    checkEmptyState();
                }, 3000);
            }
        }

        function createPostCard(post) {
            const card = document.createElement('div');
            card.className = 'post-card';
            card.onclick = () => window.open(`https://reddit.com${post.permalink}`, '_blank');
            
            card.innerHTML = `
                <div class="post-header">
                    <span class="post-author">u/${post.author}</span>
                    <span>•</span>
                    <span>${getTimeAgo(post.created_utc)}</span>
                </div>
                <div class="post-title">${escapeHtml(post.title)}</div>
                <div class="post-footer">
                    <span class="post-votes">⬆ ${formatNumber(post.ups)}</span>
                    <span class="post-comments">💬 ${formatNumber(post.num_comments)}</span>
                </div>
            `;
             
            return card;
        }

        function removeLane(button) {
            const lane = button.closest('.lane');
            lane.remove();
            checkEmptyState();
        }

        function checkEmptyState() {
            const lanes = document.querySelectorAll('.lane');
            if (lanes.length === 0) {
                lanesContainer.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">📋</div>
                        <h2>No Subreddits Yet</h2>
                        <p>Add a subreddit above to get started!</p>
                    </div>
                `;
            }
        }

        function showError(message) {
            errorMessage.textContent = message;
            errorMessage.classList.add('show');
            setTimeout(() => {
                errorMessage.classList.remove('show');
            }, 5000);
        }

        function getTimeAgo(timestamp) {
            const seconds = Math.floor(Date.now() / 1000 - timestamp);
            
            if (seconds < 60) return 'just now';
            if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
            if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
            return `${Math.floor(seconds / 86400)}d ago`;
        }

        function formatNumber(num) {
            if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
            if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
            return num.toString();
        }

        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }


// solution 1 : using the header but requires OAuth

// const response = await fetch(`https://www.reddit.com/r/${subreddit}.json?limit=25`, {
//             headers: {
//                 'User-Agent': 'MyRedditApp/1.0'
//             }
//         })


// solution 2: // using the CORS Policy
// const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(`https://www.reddit.com/r/${subreddit}.json?limit=25`)}`)

