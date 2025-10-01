// 食物类 - 控制食物的生成和绘制
class Food {
    constructor(game) {
        this.game = game;
        this.x = 0;
        this.y = 0;
        this.generateNewPosition([]); // 生成初始位置
    }
    
    // 生成新的食物位置，确保不会出现在蛇身上
    generateNewPosition(snakeBody) {
        const { canvasWidth, canvasHeight, gridSize } = this.game;
        let newX, newY;
        let isOnSnake;
        
        // 生成不在蛇身上的位置
        do {
            isOnSnake = false;
            
            // 生成网格对齐的随机位置
            newX = Math.floor(Math.random() * (canvasWidth / gridSize)) * gridSize;
            newY = Math.floor(Math.random() * (canvasHeight / gridSize)) * gridSize;
            
            // 检查是否与蛇身重叠
            for (const segment of snakeBody) {
                if (newX === segment.x && newY === segment.y) {
                    isOnSnake = true;
                    break;
                }
            }
        } while (isOnSnake);
        
        this.x = newX;
        this.y = newY;
    }
    
    // 绘制食物
    draw() {
        const { ctx, gridSize } = this.game;
        
        // 绘制食物主体（苹果形状）
        ctx.fillStyle = '#FF5252';
        ctx.shadowColor = 'rgba(255, 82, 82, 0.8)';
        ctx.shadowBlur = 10;
        
        // 绘制圆形作为苹果主体
        ctx.beginPath();
        ctx.arc(
            this.x + gridSize / 2, 
            this.y + gridSize / 2, 
            gridSize / 2 - 2, 
            0, 
            Math.PI * 2
        );
        ctx.fill();
        
        // 绘制苹果柄
        ctx.fillStyle = '#8D6E63';
        ctx.beginPath();
        ctx.ellipse(
            this.x + gridSize / 2, 
            this.y + gridSize / 4, 
            gridSize / 8, 
            gridSize / 12, 
            0, 
            0, 
            Math.PI * 2
        );
        ctx.fill();
        
        // 绘制叶子
        ctx.fillStyle = '#4CAF50';
        ctx.beginPath();
        ctx.arc(
            this.x + gridSize * 3/4, 
            this.y + gridSize / 4, 
            gridSize / 8, 
            0, 
            Math.PI * 2
        );
        ctx.fill();
        
        // 重置阴影
        ctx.shadowBlur = 0;
    }
}
    