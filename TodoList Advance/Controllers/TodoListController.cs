using Microsoft.AspNetCore.Mvc;
using TodoList_Advance.Data;
using TodoList_Advance.Models;
using System.Security.Claims;

namespace TodoList_Advance.Controllers
{
    public class TodoListController : Controller
    {
        private readonly ApplicationDbContext _context;

        public TodoListController(ApplicationDbContext context)
        {
            _context = context;
        }

      

        [HttpPost]
        public IActionResult CreateTask(TodoTask task)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (task.Id == 0)
            {
                //CREATE
                task.UserId = userId;
                _context.Tasks.Add(task);
            }
            else
            {
                var existingTask = _context.Tasks.FirstOrDefault(t => t.Id == task.Id && t.UserId == userId);
                if (existingTask != null)
                {
                    existingTask.Title = task.Title;
                    existingTask.Description = task.Description;
                    existingTask.Categories = task.Categories;
                    existingTask.Progress = task.Progress;
                    existingTask.Priority = task.Priority;
                }

            }
            _context.SaveChanges();

            return RedirectToAction("Dashboard");

        }

        public IActionResult Dashboard()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var tasks = _context.Tasks.Where(t => t.UserId == userId).ToList();
            return View(tasks);
        }

        public IActionResult TaskCreate()
        {
            return View();
        }

        public IActionResult Delete (int id)
        {
            var task = _context.Tasks.Find(id);

            if (task != null)
            {
                _context.Tasks.Remove(task);
                _context.SaveChanges();
            }

            return RedirectToAction("Dashboard");
        }
    }
}
