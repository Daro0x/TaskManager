using TaskManager.Api.Models;

namespace TaskManager.Api.DTOs
{
    public class TaskResponse
    {
        public int Id { get; set; }
        public string Titulo { get; set; } = string.Empty;
        public string? Comentario { get; set; }
        public DateOnly? Fecha { get; set; }
        public TimeOnly? Hora { get; set; }
        public string? Lugar { get; set; }
        public Frecuencia Frecuencia { get; set; }
        public Prioridad Prioridad { get; set; }
        public bool EstaCompletada { get; set; }
        public DateTime CreadoEn { get; set; }
        public DateTime? ActualizadoEn { get; set; }
    }
}
