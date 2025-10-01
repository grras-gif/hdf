// 游戏类 - 管理游戏状态和主要逻辑
class Game {
    constructor(canvasId) {
        // 获取画布和上下文
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        // 游戏配置
        this.gridSize = 20; // 网格大小
        this.canvasWidth = 600; // 画布宽度
        this.canvasHeight = 600; // 画布高度
        
        // 设置画布尺寸
        this.canvas.width = this.canvasWidth;
        this.canvas.height = this.canvasHeight;
        
        // 游戏状态
        this.score = 0;
        this.highScore = localStorage.getItem('snakeHighScore') || 0;
        this.gameSpeed = 150; // 初始速度(毫秒)
        this.gameLoopId = null;
        this.isRunning = false;
        this.isPaused = false;
        
        // 初始化游戏元素
        this.snake = new Snake(this);
        this.food = new Food(this);
        
        // 更新高分显示
        document.getElementById('highScore').textContent = this.highScore;
        
        // 绑定事件处理
        this.bindEvents();
    }
    
    // 绑定游戏事件
    bindEvents() {
        // 键盘控制
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // 按钮控制
        document.getElementById('startBtn').addEventListener('click', () => this.start());
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
        document.getElementById('startScreenBtn').addEventListener('click', () => this.start());
        document.getElementById('playAgainBtn').addEventListener('click', () => this.reset());
        document.getElementById('resumeBtn').addEventListener('click', () => this.togglePause());
    }
    
    // 处理键盘输入
    handleKeyPress(e) {
        // 方向键控制蛇的移动
        switch(e.key) {
            case 'ArrowUp':
                if (this.snake.direction !== 'down') {
                    this.snake.setDirection('up');
                }
                break;
            case 'ArrowDown':
                if (this.snake.direction !== 'up') {
                    this.snake.setDirection('down');
                }
                break;
            case 'ArrowLeft':
                if (this.snake.direction !== 'right') {
                    this.snake.setDirection('left');
                }
                break;
            case 'ArrowRight':
                if (this.snake.direction !== 'left') {
                    this.snake.setDirection('right');
                }
                break;
            case ' ': // 空格键暂停/继续
                if (this.isRunning) {
                    this.togglePause();
                }
                break;
        }
    }
    
    // 开始游戏
    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.isPaused = false;
        
        // 隐藏开始屏幕
        document.getElementById('startScreen').classList.add('hidden');
        document.getElementById('pauseScreen').classList.add('hidden');
        document.getElementById('gameOver').classList.add('hidden');
        
        // 更新按钮状态
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        
        // 开始游戏循环
        this.gameLoop();
    }
    
    // 游戏主循环
    gameLoop() {
        if (!this.isRunning || this.isPaused) return;
        
        // 清除画布
        this.clear();
        
        // 移动蛇
        this.snake.move();
        
        // 检查碰撞
        if (this.checkCollisions()) {
            this.gameOver();
            return;
        }
        
        // 检查是否吃到食物
        if (this.snake.checkFoodCollision(this.food)) {
            this.handleFoodEaten();
        }
        
        // 绘制游戏元素
        this.drawGrid();
        this.snake.draw();
        this.food.draw();
        
        // 继续游戏循环
        this.gameLoopId = setTimeout(() => this.gameLoop(), this.gameSpeed);
    }
    
    // 清除画布
    clear() {
        this.ctx.fillStyle = '#1A1A1A';
        this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
    }
    
    // 绘制网格
    drawGrid() {
        this.ctx.strokeStyle = '#2D2D2D';
        this.ctx.lineWidth = 1;
        
        // 绘制水平线
        for (let y = 0; y <= this.canvasHeight; y += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvasWidth, y);
            this.ctx.stroke();
        }
        
        // 绘制垂直线
        for (let x = 0; x <= this.canvasWidth; x += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvasHeight);
            this.ctx.stroke();
        }
    }
    
    // 检查碰撞
    checkCollisions() {
        const head = this.snake.body[0];
        
        // 检查是否撞墙
        if (head.x < 0 || head.x >= this.canvasWidth || 
            head.y < 0 || head.y >= this.canvasHeight) {
            return true;
        }
        
        // 检查是否撞到自己
        for (let i = 1; i < this.snake.body.length; i++) {
            if (head.x === this.snake.body[i].x && head.y === this.snake.body[i].y) {
                return true;
            }
        }
        
        return false;
    }
    
    // 处理吃到食物的情况
    handleFoodEaten() {
        // 增加分数
        this.score += 10;
        document.getElementById('score').textContent = this.score;
        
        // 加速游戏
        if (this.gameSpeed > 60) {
            this.gameSpeed -= 2;
        }
        
        // 生成新食物
        this.food.generateNewPosition(this.snake.body);
        
        // 蛇生长
        this.snake.grow();
    }
    
    // 暂停/继续游戏
    togglePause() {
        if (!this.isRunning) return;
        
        this.isPaused = !this.isPaused;
        
        if (this.isPaused) {
            // 暂停游戏
            clearTimeout(this.gameLoopId);
            document.getElementById('pauseScreen').classList.remove('hidden');
            document.getElementById('pauseBtn').innerHTML = '<i class="fa fa-play mr-2"></i>继续';
        } else {
            // 继续游戏
            document.getElementById('pauseScreen').classList.add('hidden');
            document.getElementById('pauseBtn').innerHTML = '<i class="fa fa-pause mr-2"></i>暂停';
            this.gameLoop();
        }
    }
    
    // 游戏结束
    gameOver() {
        this.isRunning = false;
        
        // 清除游戏循环
        clearTimeout(this.gameLoopId);
        
        // 更新最高分
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('snakeHighScore', this.highScore);
            document.getElementById('highScore').textContent = this.highScore;
        }
        
        // 显示游戏结束界面
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('gameOver').classList.remove('hidden');
        
        // 更新按钮状态
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
    }
    
    // 重置游戏
    reset() {
        // 清除游戏循环
        clearTimeout(this.gameLoopId);
        
        // 重置分数
        this.score = 0;
        document.getElementById('score').textContent = this.score;
        
        // 重置速度
        this.gameSpeed = 150;
        
        // 重置游戏元素
        this.snake.reset();
        this.food.generateNewPosition(this.snake.body);
        
        // 清除画布
        this.clear();
        this.drawGrid();
        this.snake.draw();
        this.food.draw();
        
        // 重置状态和按钮
        this.isRunning = false;
        this.isPaused = false;
        document.getElementById('startScreen').classList.remove('hidden');
        document.getElementById('pauseScreen').classList.add('hidden');
        document.getElementById('gameOver').classList.add('hidden');
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
        document.getElementById('pauseBtn').innerHTML = '<i class="fa fa-pause mr-2"></i>暂停';
    }
}
    