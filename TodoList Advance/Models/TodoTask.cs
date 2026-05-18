using System.ComponentModel.DataAnnotations;
using TodoList_Advance.Data;
namespace TodoList_Advance.Models
{
    public class TodoTask
    {
        [Key]
        public int Id { get; set; }

        [StringLength(50)]
        public string Title { get; set; }

        public string Description { get; set; }

        public string Progress { get; set; }

        public string Categories { get; set; }

        public string Priority { get; set; }

        public string UserId { get; set; }

    }
}
