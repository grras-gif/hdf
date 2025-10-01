// 贪吃蛇类 - 控制蛇的行为和绘制
class Snake {
    constructor(game) {
        this.game = game;
        this.reset();
    }
    
    // 重置蛇的状态
    reset() {
        // 初始位置和长度
        const centerX = Math.floor(this.game.canvasWidth / 2 / this.game.gridSize) * this.game.gridSize;
        const centerY = Math.floor(this.game.canvasHeight / 2 / this.game.gridSize) * this.game.gridSize;
        
        this.body = [
            { x: centerX, y: centerY },
            { x: centerX - this.game.gridSize, y: centerY },
            { x: centerX - this.game.gridSize * 2, y: centerY }
        ];
        
        // 初始方向
        this.direction = 'right';
        this.nextDirection = 'right';
    }
    
    // 设置蛇的移动方向
    setDirection(newDirection) {
        // 防止180度反向移动
        const oppositeDirections = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };
        
        if (newDirection !== oppositeDirections[this.direction]) {
            this.nextDirection = newDirection;
        }
    }
    
    // 移动蛇
    move() {
        // 更新方向
        this.direction = this.nextDirection;
        
        // 创建新头部
        const head = { ...this.body[0] };
        
        // 根据方向移动头部
        switch (this.direction) {
            case 'up':
                head.y -= this.game.gridSize;
                break;
            case 'down':
                head.y += this.game.gridSize;
                break;
            case 'left':
                head.x -= this.game.gridSize;
                break;
            case 'right':
                head.x += this.game.gridSize;
                break;
        }
        
        // 将新头部添加到身体前面
        this.body.unshift(head);
        
        // 如果没有吃到食物，移除尾部（蛇没有生长）
        if (!this.ateFood) {
            this.body.pop();
        } else {
            this.ateFood = false;
        }
    }
    
    // 检查是否吃到食物
    checkFoodCollision(food) {
        const head = this.body[0];
        if (head.x === food.x && head.y === food.y) {
            this.ateFood = true;
            return true;
        }
        return false;
    }
    
    // 蛇生长（吃到食物后）
    grow() {
        // 生长逻辑在move()方法中处理
        // 这里只是确保 ateFood 标志被正确设置
        this.ateFood = true;
    }
    
    // 绘制蛇
    draw() {
        this.body.forEach((segment, index) => {
            // 头部使用不同的颜色
            if (index === 0) {
                this.drawHead(segment);
            } else {
                this.drawBodySegment(segment, index);
            }
        });
    }
    
    // 绘制蛇头
    drawHead(segment) {
        const { ctx, gridSize } = this.game;
        
        // 绘制头部主体
        ctx.fillStyle = '#4CAF50';
        ctx.shadowColor = 'rgba(76, 175, 80, 0.8)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(
            segment.x + 1, 
            segment.y + 1, 
            gridSize - 2, 
            gridSize - 2, 
            8
        );
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // 绘制眼睛
        ctx.fillStyle = 'white';
        const eyeSize = gridSize / 5;
        
        // 根据方向调整眼睛位置
        switch (this.direction) {
            case 'up':
                ctx.beginPath();
                ctx.arc(segment.x + gridSize / 3, segment.y + gridSize / 3, eyeSize, 0, Math.PI * 2);
                ctx.arc(segment.x + gridSize * 2 / 3, segment.y + gridSize / 3, eyeSize, 0, Math.PI * 2);
                ctx.fill();
                break;
            case 'down':
                ctx.beginPath();
                ctx.arc(segment.x + gridSize / 3, segment.y + gridSize * 2 / 3, eyeSize, 0, Math.PI * 2);
                ctx.arc(segment.x + gridSize * 2 / 3, segment.y + gridSize * 2 / 3, eyeSize, 0, Math.PI * 2);
                ctx.fill();
                break;
            case 'left':
                ctx.beginPath();
                ctx.arc(segment.x + gridSize / 3, segment.y + gridSize / 3, eyeSize, 0, Math.PI * 2);
                ctx.arc(segment.x + gridSize / 3, segment.y + gridSize * 2 / 3, eyeSize, 0, Math.PI * 2);
                ctx.fill();
                break;
            case 'right':
                ctx.beginPath();
                ctx.arc(segment.x + gridSize * 2 / 3, segment.y + gridSize / 3, eyeSize, 0, Math.PI * 2);
                ctx.arc(segment.x + gridSize * 2 / 3, segment.y + gridSize * 2 / 3, eyeSize, 0, Math.PI * 2);
                ctx.fill();
                break;
        }
    }
    
    // 绘制蛇身体部分
    drawBodySegment(segment, index) {
        const { ctx, gridSize } = this.game;
        
        // 创建渐变效果，使身体有层次感
        const gradient = ctx.createLinearGradient(
            segment.x, 
            segment.y, 
            segment.x + gridSize, 
            segment.y + gridSize
        );
        
        // 根据位置设置不同的颜色，创建渐变效果
        const colorOffset = (index % 5) * 0.1;
        gradient.addColorStop(0, `rgba(139, 195, 74, ${0.8 + colorOffset})`);
        gradient.addColorStop(1, `rgba(76, 175, 80, ${0.7 + colorOffset})`);
        
        ctx.fillStyle = gradient;
        
        // 绘制身体部分
        ctx.beginPath();
        ctx.roundRect(
            segment.x + 1, 
            segment.y + 1, 
            gridSize - 2, 
            gridSize - 2, 
            4
        );
        ctx.fill();
    }
}
    