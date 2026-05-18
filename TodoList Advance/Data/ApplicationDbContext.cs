using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using TodoList_Advance.Models;
namespace TodoList_Advance.Data
{
    public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : IdentityDbContext(options)
    {
         public DbSet<TodoTask> Tasks { get; set; }
    }
}
