
/*
    Author: Austin Flynn
    Project: CA2 - Reelhouse Cinema
    Page: Movies
    Module: Web Design and Client-Side Scripting
*/

// MOVIES: POSTER IMAGE ROLLOVER

var posters = document.getElementsByClassName("movie-poster");

for (var i = 0; i < posters.length; i++) {

    // SHOW FILM SCENE WHEN MOUSE ENTERS
    posters[i].onmouseenter = function () {
        var scene = this.getAttribute("data-scene");
        this.src = scene;
    };

    // RESTORE ORIGINAL POSTER WHEN MOUSE LEAVES
    posters[i].onmouseleave = function () {
        var poster = this.getAttribute("data-poster");
        this.src = poster;
    };
}


/*
    BOOTSTRAP MODAL: VIDEO PLAYBACK FIX

    Pause the film trailer when the Bootstrap modal closes
    so that audio does not continue playing in the background.
*/

var modals = document.getElementsByClassName("modal");

for (var j = 0; j < modals.length; j++) {

    modals[j].addEventListener("hide.bs.modal", function () {

        var videos = this.getElementsByTagName("video");

        for (var k = 0; k < videos.length; k++) {
            videos[k].pause();
        }

    });

}
