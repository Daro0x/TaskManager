using System.ComponentModel.DataAnnotations;

namespace TaskManager.Api.Models
{
    public class TaskItem
    {
        public int Id { get; set; }
        [Required]
        public string Titulo { get; set; } = string.Empty;
        public string? Comentario { get; set; }
        public DateOnly? Fecha { get; set; }
        public TimeOnly? Hora { get; set; }
        public string? Lugar { get; set; }
        public Frecuencia Frecuencia { get; set; } = Frecuencia.UnaVez;
        public Prioridad Prioridad { get; set; } = Prioridad.Media;
        public bool EstaCompletada { get; set; } = false;
        public DateTime CreadoEn { get; set; } = DateTime.UtcNow;
        public DateTime? ActualizadoEn {  get; set; } 
    }

    public enum Frecuencia
    {
        UnaVez,
        Diaria,
        Semanal,
        Mensual
    }

    public enum Prioridad
    {
        Baja,
        Media,
        Alta
    }
}
