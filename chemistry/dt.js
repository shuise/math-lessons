// 百度统计
(function() {
    window._hmt = window._hmt || [];
    var hm = document.createElement("script");
    hm.src = "https://hm.baidu.com/hm.js?4f2d8402fb6b0cb7227ec1d03b750df7";
    var s = document.getElementsByTagName("script")[0];
    s.parentNode.insertBefore(hm, s);
})();

// 随堂测试 / 错题库入口：由本脚本自动加载，所有引用 dt.js 的页面都会出现
(function() {
    try {
        var s = document.currentScript;
        if (!s || !s.src) return;
        var root = s.src.replace(/\/dt\.js(?:\?.*)?$/, "");
        window.__chemRoot = root;
        if (document.getElementById("chem-quiz-widget-script")) return;
        var add = document.createElement("script");
        add.id = "chem-quiz-widget-script";
        add.src = root + "/assets/quiz-widget.js";
        add.async = true;
        (document.head || document.body).appendChild(add);
    } catch (e) { /* 忽略加载失败 */ }
})();
