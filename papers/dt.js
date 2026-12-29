// 百度统计（仅 http/https 页面加载；file:// 本地预览无 Referer，百度会返回空脚本导致 ERR_CONNECTION_CLOSED）
(function() {
    if (!/^https?:$/.test(location.protocol)) return;
    window._hmt = window._hmt || [];
    var hm = document.createElement("script");
    hm.src = "https://hm.baidu.com/hm.js?4f2d8402fb6b0cb7227ec1d03b750df7";
    var s = document.getElementsByTagName("script")[0];
    s.parentNode.insertBefore(hm, s);
})();
