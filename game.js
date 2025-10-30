// 點子 1：定義三個等級的元素庫
const element_set_45 = [{ "name": "氫", "symbol": "H" }, { "name": "氦", "symbol": "He" }, { "name": "鋰", "symbol": "Li" }, { "name": "鈹", "symbol": "Be" }, { "name": "硼", "symbol": "B" }, { "name": "碳", "symbol": "C" }, { "name": "氮", "symbol": "N" }, { "name": "氧", "symbol": "O" }, { "name": "氟", "symbol": "F" }, { "name": "氖", "symbol": "Ne" }, { "name": "鈉", "symbol": "Na" }, { "name": "鎂", "symbol": "Mg" }, { "name": "鋁", "symbol": "Al" }, { "name": "矽", "symbol": "Si" }, { "name": "磷", "symbol": "P" }, { "name": "硫", "symbol": "S" }, { "name": "氯", "symbol": "Cl" }, { "name": "氬", "symbol": "Ar" }, { "name": "鉀", "symbol": "K" }, { "name": "鈣", "symbol": "Ca" }, { "name": "鈧", "symbol": "Sc" }, { "name": "鈦", "symbol": "Ti" }, { "name": "釩", "symbol": "V" }, { "name": "鉻", "symbol": "Cr" }, { "name": "錳", "symbol": "Mn" }, { "name": "鐵", "symbol": "Fe" }, { "name": "鈷", "symbol": "Co" }, { "name": "鎳", "symbol": "Ni" }, { "name": "銅", "symbol": "Cu" }, { "name": "鋅", "symbol": "Zn" }, { "name": "鎵", "symbol": "Ga" }, { "name": "鍺", "symbol": "Ge" }, { "name": "砷", "symbol": "As" }, { "name": "硒", "symbol": "Se" }, { "name": "溴", "symbol": "Br" }, { "name": "氪", "symbol": "Kr" }, { "name": "銣", "symbol": "Rb" }, { "name": "鍶", "symbol": "Sr" }, { "name": "釔", "symbol": "Y" }, { "name": "鋯", "symbol": "Zr" }, { "name": "鈮", "symbol": "Nb" }, { "name": "鉬", "symbol": "Mo" }, { "name": "鎝", "symbol": "Tc" }, { "name": "釕", "symbol": "Ru" }, { "name": "銠", "symbol": "Rh" }];
const element_set_20 = element_set_45.slice(0, 20); // 1-20
const element_set_36 = element_set_45.slice(0, 36); // 1-36

var shuffle = function (array) {
    var currentIndex = array.length, temporaryValue, randomIndex;
    while (0 !== currentIndex) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex -= 1;
        temporaryValue = array[currentIndex];
        array[currentIndex] = array[randomIndex];
        array[randomIndex] = temporaryValue;
    }
    return array;
};

// 遊戲狀態變數
var question_set = [];
var current_question = null;
var scoreP1 = 0;
var scoreP2 = 0;
// 點子 1：儲存當前遊戲設定，供「重新開始」使用
var current_game_settings = {};

// (頁面載入完成後執行)
$(document).ready(function () {
    // 點子 1：綁定「開始選單」按鈕
    $("#btn-basic").on("click", function() {
        // (元素庫, 卡片格數, 每行欄數)
        start_game(element_set_20, 20, 5); 
    });
    $("#btn-applied").on("click", function() {
        start_game(element_set_36, 24, 6);
    });
    $("#btn-advanced").on("click", function() {
        start_game(element_set_45, 24, 6);
    });

    // 綁定遊戲結束按鈕
    $("#restart-button").on("click", init_game); // 重新開始 (使用相同設定)
    $("#back-to-menu-button").on("click", show_menu); // 返回選單
});

// 點子 1：新函數 - 顯示選單
function show_menu() {
    $("#main-game").hide();
    $("#game-over-message").hide();
    $("#start-screen").show();
}

// 點子 1：新函數 - 準備並開始遊戲
function start_game(set, size, cols) {
    // 儲存設定
    current_game_settings = {
        element_set: set,
        card_size: size,
        columns: cols
    };
    
    // 切換畫面
    $("#start-screen").hide();
    $("#main-game").show();

    // 初始化遊戲
    init_game();
}

// 遊戲初始化 (點子 1：修改為讀取設定)
function init_game() {
    // 重置分數
    scoreP1 = 0;
    scoreP2 = 0;
    $("#score-p1").text(scoreP1);
    $("#score-p2").text(scoreP2);

    // 隱藏遊戲結束訊息，顯示遊戲區
    $("#game-over-message").hide();
    $("#game-container").show();
    $("#question-area").show();

    // 讀取遊戲設定
    var selected_set = current_game_settings.element_set;
    var card_size = current_game_settings.card_size;
    var cols = current_game_settings.columns;

    // 產生答案卡 (e.g., 20 或 24 格)
    var list_A = shuffle(selected_set).slice(0, card_size);
    // 產生題目 (來源相同)
    question_set = shuffle(list_A.slice()); 

    // 產生兩邊「相同」的卡片 (e.g., 4x5 或 4x6)
    generate_card(list_A, "#card-p1", cols);
    generate_card(list_A, "#card-p2", cols);

    // 綁定點擊事件 (要先清空舊的，避免重複綁定)
    $("#card-p1 td").off("click").on("click", function() {
        handle_click(this, 'P1');
    });
    $("#card-p2 td").off("click").on("click", function() {
        handle_click(this, 'P2');
    });

    // 產生第一題
    generate_question();
}

// 產生卡片 (點子 1：修改為動態欄數)
function generate_card(list, targetID, cols) {
    var $target = $(targetID);
    $target.empty(); // 清空舊卡片
    var $table = $("<table></table>");
    $table.addClass("cols-" + cols); // 加上 class (cols-5 或 cols-6)

    var rows = Math.ceil(list.length / cols); // e.g., 20/5=4, 24/6=4
    
    for (var i = 0; i < rows; i++) { 
        var $tr = $("<tr></tr>");
        for (var j = 0; j < cols; j++) { 
            var index = i * cols + j;
            if (index < list.length) {
                var element = list[index];
                var $td = $("<td></td>");
                $td.text(element.symbol);
                $td.data("name", element.name);
                $td.data("symbol", element.symbol);
                // 加上 class 方便同步標記 (e.g., class="cell-Na")
                $td.addClass("cell-" + element.symbol);
                $tr.append($td);
            }
        }
        $table.append($tr);
    }
    $target.append($table);
}

// 產生下一題
function generate_question() {
    if (question_set.length > 0) {
        current_question = question_set.pop();
        $("#question-area").text(current_question.name);
    } else {
        // 沒題目了 = 遊戲結束
        game_over();
    }
}

// 核心：處理搶答點擊
function handle_click(cell, player) {
    var $cell = $(cell);

    // 1. 檢查是否點過了？
    if ($cell.hasClass("found")) {
        return; // 已經被找到了，不處理
    }

    // 2. 檢查是否點對了？
    if ($cell.data("name") === current_question.name) {
        // 點對了！
        
        // 3. 加分
        if (player === 'P1') {
            scoreP1++;
            $("#score-p1").text(scoreP1);
        } else {
            scoreP2++;
            $("#score-p2").text(scoreP2);
        }

        // 4. 點子 2：同步標記「兩邊」的卡片 (加上 .found, .winner, .loser)
        var symbol = $cell.data("symbol");
        
        // 先把兩邊都標記為 .found (防止重複點擊)
        $(".cell-" + symbol).addClass("found");
        
        // 標記贏家 (被點擊的那個)
        $cell.addClass("winner");

        // 標記輸家 (另一邊的那個)
        if (player === 'P1') {
            $("#card-p2 .cell-" + symbol).addClass("loser");
        } else {
            $("#card-p1 .cell-" + symbol).addClass("loser");
        }

        // 5. 產生下一題
        generate_question();

    } else {
        // 點錯了！ (給予 0.3 秒的紅色懲罰提示)
        $cell.addClass("wrong");
        setTimeout(function() {
            $cell.removeClass("wrong");
        }, 300);
    }
}

// 遊戲結束處理
function game_over() {
    $("#game-container").hide();
    $("#question-area").hide();

    // 判斷勝負
    var result_text = `P1: ${scoreP1} 分 vs P2: ${scoreP2} 分<br>`;
    if (scoreP1 > scoreP2) {
        result_text += "玩家 1 獲勝！";
    } else if (scoreP2 > scoreP1) {
        result_text += "玩家 2 獲勝！";
    } else {
        result_text += "平手！";
    }
    
    $("#final-score").html(result_text);
    $("#game-over-message").show();
}