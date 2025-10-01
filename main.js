// 当页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    // 创建游戏实例
    const game = new Game('gameCanvas');
    
    // 添加窗口大小调整处理
    window.addEventListener('resize', () => {
        // 可以在这里添加响应式调整逻辑
        // 对于贪吃蛇游戏，通常保持固定尺寸更合适
    });
    
    // 暴露游戏实例到全局，方便调试（可选）
    window.snakeGame = game;
});
    