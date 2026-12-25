using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Yi.Framework.Rbac.Application.Contracts.Dtos.Menu
{
    public class MenuTree
    {
        public Guid Id { get; set; }
        public Guid ParentId { get; set; }
        public string? Path { get; set; }
        public string? Name { get; set; }
        public MenuMeta Meta { get; set; }
        public List<MenuTree> Children { get; set; }
    }
    public class MenuMeta {
        public string? Icon { get; set; }
        public string? Title{ get; set; }
        public string? Component { get; set; }
        public List<string> Roles{ get; set; }
        public List<string> Auths { get; set; }
        public string? FrameSrc { get; set; }
        public string? FrameLoading { get; set; }
        public bool? KeepAlive { get; set; }
        public bool? ShowLink { get; set; } 
    }
    
}
