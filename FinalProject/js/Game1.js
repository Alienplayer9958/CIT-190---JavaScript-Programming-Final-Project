$(function () {
    const correctMatches = {
        "targetZombie": ["itemSword"],
        "targetWizard": ["itemPotion", "itemStaff"],
        "targetMerchant": ["itemBag"]
    };

    let correctCount = 0;
    const totalNeeded = 4;
    let gameWon = false;

    $(".draggable").draggable({
        revert: "invalid",
        containment: "#gameContainer",
        cursor: "move",
        stack: ".draggable",
        cursorAt: { top: 50, left: 50 },
        revertDuration: 300,
        scroll: false
    });

    $(".draggable").each(function () {
        const $this = $(this);
        $this.data("origCSS", {
            top: $this.css("top"),
            left: $this.css("left"),
            position: $this.css("position")
        });
    });

    $(".dropzone").droppable({
        hoverClass: "hovered",
        drop: function (event, ui) {
            const droppableId = $(this).attr("id");
            const draggableId = ui.draggable.attr("id");
            const allowed = correctMatches[droppableId] || [];

            if (allowed.includes(draggableId)) {
                ui.draggable.appendTo($(this)).css({
                    top: "10px",
                    left: "10px",
                    position: "absolute"
                });

                ui.draggable.draggable("disable");
                $(this).addClass("correct");

                const $sparkle = $('<div class="sparkle"></div>');
                $(this).append($sparkle);
                setTimeout(() => $sparkle.remove(), 800);

                correctCount++;
                checkWin();
            }

            else {
                const orig = ui.draggable.data("origCSS");

                ui.draggable.animate({
                    top: orig.top,
                    left: orig.left
                }, "slow");
                $(this).addClass("incorrect");
                setTimeout(() => $(this).removeClass("incorrect"), 500);
            }
        }
    });

    $("#resetButton").click(function () {

        correctCount = 0;
        gameWon = false;

        $(".draggable").each(function () {
            const $this = $(this);
            const orig = $this.data("origCSS");

            $("#draggables").append($this);

            $this.css({
                top: orig.top,
                left: orig.left,
                position: orig.position
            });

            $this.draggable("enable");
        });

        $(".dropzone").removeClass("correct incorrect");
        $(".sparkle").remove();
    });

    function checkWin() {
        if (gameWon) return;

        if (correctCount === totalNeeded) {
            gameWon = true;
            $("#modalBackdrop").show();
            $("#winModal").css("display", "flex");
            startSparkles();
        }
    }
    $("#playAgainBtn").click(function () {

        stopSparkles();

        gameWon = false;
        correctCount = 0;

        $("#modalBackdrop").hide();
        $("#winModal").hide();
        $("#resetButton").click();
    });

    $("#goHomeBtn").click(function () {

        stopSparkles();

        window.location.href = "index.html";
    });
});
function startSparkles() {

    sparkleInterval = setInterval(() => {

        const $spark = $("<div class='sparkle'></div>");

        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;

        const dx = (Math.random() - 0.5) * 600;
        const dy = (Math.random() - 0.5) * 600;

        $spark.css({
            left: x + "px",
            top: y + "px",
            "--dx": dx + "px",
            "--dy": dy + "px"
        });

        $("#sparkleLayer").append($spark);

        setTimeout(() => $spark.remove(), 3000);

    }, 100);
}
function stopSparkles() {

    clearInterval(sparkleInterval);
    sparkleInterval = null;

    $("#sparkleLayer").empty();
}