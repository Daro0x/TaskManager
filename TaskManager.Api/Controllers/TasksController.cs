using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.Api.Data;
using TaskManager.Api.DTOs;
using TaskManager.Api.Models;

namespace TaskManager.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TasksController(AppDbContext context) 
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TaskResponse>>> GetAll()
        {
            var tareas = await _context.Tasks.ToListAsync();
            return Ok(tareas);
        }
        [HttpPost]
        public async Task<ActionResult<TaskResponse>> Create(TaskRequest request)
        {
            var tarea = new TaskItem
            {
                Titulo = request.Titulo,
                Comentario = request.Comentario,
                Fecha = request.Fecha,
                Hora = request.Hora,
                Lugar = request.Lugar,
                Frecuencia = request.Frecuencia,
                Prioridad = request.Prioridad
            };
            _context.Tasks.Add(tarea);
            await _context.SaveChangesAsync();
            return Ok(tarea);
        }
        [HttpGet("{id}")]
        public async Task<ActionResult<TaskResponse>> GetById(int id)
        {
            var tarea = await _context.Tasks.FindAsync(id);
            if (tarea == null) return NotFound();
            return Ok(tarea);
        }
        [HttpPut("{id}")]
        public async Task<ActionResult<TaskResponse>> Update(int id, TaskRequest request)
        {
            var tarea = await _context.Tasks.FindAsync(id);
            if (tarea == null) return NotFound();
            tarea.Titulo = request.Titulo;
            tarea.Comentario = request.Comentario;
            tarea.Fecha = request.Fecha;
            tarea.Hora = request.Hora;
            tarea.Lugar = request.Lugar;
            tarea.Frecuencia = request.Frecuencia;
            tarea.Prioridad = request.Prioridad;
            tarea.ActualizadoEn = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return Ok(tarea);
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var tarea = await _context.Tasks.FindAsync(id);
            if (tarea == null) return NotFound();
            _context.Tasks.Remove(tarea);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

}
