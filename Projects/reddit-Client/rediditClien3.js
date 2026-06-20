const form = document.getElementById('addSubredditForm');
const input = document.getElementById('subredditInput');
const lanesContainer = document.getElementById('lanesContainer');
const errorMessage = document.getElementById('errorMessage');

form.addEventListener('submit', async(e) => {

    e.preventDefault()

    const subReddit = input.value.trim()

    if(subReddit){
        await addSubredditLane(subReddit)
        input.value = ''
    }
})

async function addSubredditLane(subReddit) {

    const emptyState = document.querySelector('.empty-state')

    if(emptyState){
        emptyState.style.display = 'none' // remove the empty state
    }

    const lane = createLaneElement(subReddit) // call the lane element created in the funcion createLaneElement
    lanesContainer.appendChild(lane) // add it to the container

    await fetchSubredditPosts(subReddit, lane); // pass the lane element created and the subreddit value 

}


function createLaneElement(subReddit){
    const lane = document.createElement('div')
    lane.className = 'lane'

    // added some styling tha belong to the css
    lane.innerHTML = `
        <div class="lane-header">
            <h2 class="lane-title">r/${subReddit}</h2>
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

async function fetchSubredditPosts(subReddit, laneElement) {

    const laneContent = laneElement.querySelector('.lane-content'); // this is the lane-content div element that we created

    try {
        
        const response = await fetch(`
            https://api.allorigins.win/get?url=${encodeURIComponent(`https://www.reddit.com/r/${subReddit}.json?limit=25
        `)}`) // fetch the data 

        if(!response.ok){
            throw new Error('Could not fetch the data')
        }

        const data = await response.json()

        const posts = data.data.children;

        laneContent.innerHTML = '' // reset the lane content element

        // check the length of the post object
        if(posts.length === 0){
            laneContent.innerHTML = '<p style="text-align: center; color: #818384;">No posts found</p>'; // when the lanecontent is empty display the message
            return;
        }

        posts.forEach(post => {
            const postCard = createPostCard(post.data) // call the function and pass the post data property
            laneContent.appendChild(postCard)
        });
        
    } catch (error) {

            laneContent.innerHTML = '<p style="text-align: center; color: #ff4500;">Error loading subreddit</p>';
            showError(`Could not load r/${subReddit}. Please check the subreddit name.`)

            setTimeout(() => {
                laneElement.remove() // remove the lane element after 3 seconds
                checkEmptyState() // all the function 
            }, 3000)
    }
    
}
// create a post card

function createPostCard(postData){
    const card = document.createElement('div')
    card.className = 'card'
    card.onclick = () => window.open(`https://reddit.com${post.permalink}`, '_blank');

    // create a card container that will be displayed as a post
    card.innerHTML = `
        <div class="post-header">
            <span class="post-author">u/${postData.author}</span>
            <span>•</span>
            <span>${getTimeAgo(postData.created_utc)}</span>
        </div>
        <div class="post-title">${escapeHtml(postData.title)}</div>
        <div class="post-footer">
            <span class="post-votes">⬆ ${formatNumber(postData.ups)}</span>
            <span class="post-comments">💬 ${formatNumber(postData.num_comments)}</span>
        </div>
    `;

    return card;
}

// an onclick evemt that will run when the button is clicked
function removeLane(button){
    const lane = button.closest('.lane')
    lane.remove() // remove the lane element when buutton is clicked
    checkEmptyState()
}

function showError(message){

    errorMessage.textContent = message;
    errorMessage.classList.add('show') // show the error message 
    setTimeout(() => {
        errorMessage.classList.remove('show')
    }, 5000)

}

function checkEmptyState(){
    const lanes = document.querySelectorAll('.lanes') // nodelists

    // add an emptystate div element when the nodelist of lanes is empty
    if(lanes.length === 0){
        lanesContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <h2>No Subreddits Yet</h2>
                <p>Add a subreddit above to get started!</p>
            </div>
        `;
    }
}
// function to change the time format 
 function getTimeAgo(timestamp) {

    const seconds = Math.floor(Date.now() / 1000 - timestamp);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

// function 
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

