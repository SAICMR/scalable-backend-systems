const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

router.use(authenticate);

router.get('/', taskController.getTasks);
router.post('/', authorize(['user', 'admin']), taskController.createTask);
router.put('/:id', authorize(['user', 'admin']), taskController.updateTask);
router.delete('/:id', authorize(['admin']), taskController.deleteTask);

module.exports = router;
