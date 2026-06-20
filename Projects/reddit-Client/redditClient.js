
const form = document.getElementById('addSubredditForm')
const input = document.getElementById('subredditInput')
const lanesContainer = document.getElementById('lanesContainer')
const errorMessage = document.getElementById('errorMessage');

// get the input value
//  const response = await fetch(`https://www.reddit.com/r/${subreddit}.json?limit=25`);

form.addEventListener('submit', async(e) => {
    e.preventDefault()

    const subReddit = input.value.trim()

    if(subReddit){
        await addSubredditLane(subReddit)
        input.value = ''
    }
})

async function addSubredditLane(subreddit){
    const emptyState = document.querySelector('.empty-state')

    // remove the empty state
    if(emptyState){
        emptyState.style.display = 'none'
    }

    const lane = createLaneElement(subreddit)
    lanesContainer.appendChild(lane)

    await fetchSubredditPosts(subreddit, lane) // call the function and pass the input value and the lane element 
}

//create a search element which is in form of a searching icon 
function createLaneElement(subReddit){

    // create a lane element and add a class
    const lane = document.createElement('div')
    lane.className = 'lane'

    // create a spinner to be displayed when searching for posts
    lane.innerHTML = `
        <div class = ".lane-header">
            <h2>${subReddit}</h2>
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

// fetch the reddit data 
async function fetchSubredditPosts(subreddit, laneElement) {

    const laneContent = laneElement.querySelector('.lane-content');

    try{
        // using the CORS Policy
        // const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(`https://www.reddit.com/r/${subreddit}.json?limit=25`)}`)

        const response = await fetch(`https://www.reddit.com/r/${subreddit}.json?limit=25`);

        console.log("The data is: ", response)
        
        // check if the reponse is ok and if not throw an error
        if(!response.ok){
            throw new Error('Subreddit not found')
        }

        const data = await response.json();
        console.log(data)

        const posts = data.data.children; // get the childred array of objects
        console.log(posts)

        laneContent.innerHTML = ''; // reset the container

        // check the length of the posts
        if(posts.length === 0){
            laneContent.innerHTML = '<p style="text-align: center; color: #818384;">No posts found</p>';
            return;
        }

        // loop through the post to get each posts
        posts.forEach(post => {
            const postCard = createPostCard(post.data)
            laneContent.appendChild(postCard); // add it to the lanecontainer
            console.log(post)
        });

    }
    catch(error){
        laneContent.innerHTML = '<p style="text-align: center; color: #ff4500;">Error loading subreddit</p>'; // ouptut an error if the api does not fetch the data
        showError(`Could not load r/${subreddit}. Please check the subreddit name and try again.`); // pass the error argument to the showerror function 
        console.log(error)

        setTimeout(() => {
            laneElement.remove(); // remove the div element after 3 seconds
            checkEmptyState(); // callback the checkempty state when the error is displayed
        })
    }
}

// function to display the reddit data 

function createPostCard(postData){
    const card = document.createElement('div')
    card.className = 'post-card'

    // add an onlick event function that is going to open the post on a nwe tab when clicked
    card.onclick = () => window.open(`https://reddit.com${postData.permalink}`, '_blank')

    // create a psot card
    card.innerHTML = `
        <div class = "post-header">
            <span class = "post-author">u/${postData.author}</span>
            <span>•</span>
            <span>${getTimeAgo(postData.created_utc)}</span>
        </div>
        <div class = "post-title">${escapeHtml(postData.title)}</div>
        <div class="post-footer">
            <span class="post-votes">⬆ ${formatNumber(postData.ups)}</span>
            <span class="post-comments">💬 ${formatNumber(postData.num_comments)}</span>
        </div>
    `;

    return card;
}

// function to remove the lane element 
function removeLane(button){
    const laneBtn = button.closet(button); // get the button and add some functionality
    laneBtn.remove();
     checkEmptyState();
}

// show the error message when the error fetching the data
function showError(message){
    errorMessage.textContent = message; // message will be displayed in the error message element
    errorMessage.classList.add('show') // show the element 
    setTimeout(() => {
        errorMessage.classList.remove('show') // remove the classlist of show aafter 3 seconds
    }, 3000);
}

// check if the lane container is empty and if so add the empty state container
function checkEmptyState(){
    const lanes = document.querySelectorAll('lane') ; // get all element with a class of lane- nodelist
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

// display the time in seconds minutes, hours and days
function getTimeAgo(timestamp){
    // get the value of seconds
    const seconds = Math.floor((Date.now / 1000 - timestamp)); 

    if(seconds < 60) return 'Just now'; // milliseconds to seconds
    if(seconds < 3600) return `${Math.floor(seconds / 60)}m ago`; // Milliseconds to minutes
    if(seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`; // milliseconds to hours
    return `${Math.floor(seconds / 86400)}d ago`; // milliseonds to days

}
// display the number of views each post gets
function formatNumber(num){

    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
}

// display the number of comments 
function escapeHtml(text){
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML;
}