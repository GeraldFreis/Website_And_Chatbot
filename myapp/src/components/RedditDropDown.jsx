import {useState} from "react";

function RedditDropDown({open, setOpen, setSubreddit}){

    return (
        <div className="grid items-center justify-center text-center pt-4" >
            <button 
                id="subredditSelector"
                data-dropdown-placement="bottom"
                className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 text-center inline-flex items-center text-center dark:hover:text-white px-3 border rounded-lg bg-white"
                type="button"
                onClick={()=>{setOpen(!open)}}
            >
                Choose Subreddit ▼
            </button>
            {open && <div id="subredditsToSelect"
                className={`z-10 bg-primary divide-y rounded-lg shadow-sm w-44 from-accent to-primary dark:from-gray-800 dark:to-gray-900`}>
                <ul className="py-2 text-sm text-white dark:text-gray-200" aria-labelledby="dropdown-button">
                    <li>
                    <button type="button" id="AskReddit" className="block px-4 py-2 hover:bg-gray-100 text-blue:400 dark:hover:bg-gray-600 dark:hover:text-blue-400" onClick={()=>{setOpen(!open); setSubreddit("AskReddit");}}>r/AskReddit</button>
                    </li>
                    <li>
                    <button type="button" id="WorldNews" className="block px-4 py-2 hover:bg-gray-100 text-blue:400 dark:hover:bg-gray-600 dark:hover:text-blue-400" onClick={()=>{setOpen(!open); setSubreddit("worldnews");}}>r/worldnews</button>
                    </li>
                    <li>
                    <button type="button" id="Technology" className="block px-4 py-2 hover:bg-gray-100 text-blue:400 dark:hover:bg-gray-600 dark:hover:text-blue-400" onClick={()=>{setOpen(!open); setSubreddit("technology");}}>r/technology</button>
                    </li>
                    <li>
                    <button type="button" id="UnpopularOpinion" className="block px-4 py-2 hover:bg-gray-100 text-blue:400 dark:hover:bg-gray-600 dark:hover:text-blue-400" onClick={()=>{setOpen(!open); setSubreddit("unpopularopinion");}}>r/unpopularopinion</button>
                    </li>
                    <li>
                    <button type="button" id="MildlyInteresting" className="block px-4 py-2 hover:bg-gray-100 text-blue:400 dark:hover:bg-gray-600 dark:hover:text-blue-400" onClick={()=>{setOpen(!open); setSubreddit("mildlyinteresting");}}>r/mildlyinteresting</button>
                    </li>
                </ul>
            </div>
            }
        </div>
    );
}

export default RedditDropDown;