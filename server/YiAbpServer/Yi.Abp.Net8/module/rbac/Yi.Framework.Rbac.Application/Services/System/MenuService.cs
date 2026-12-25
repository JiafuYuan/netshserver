using Yi.Framework.Core.AppFolders;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MiniExcelLibs;
using SqlSugar;
using Volo.Abp.Application.Dtos;
using Yi.Framework.Core.Helper;
using Yi.Framework.Ddd.Application;
using Yi.Framework.Rbac.Application.Contracts.Dtos.Menu;
using Yi.Framework.Rbac.Application.Contracts.Dtos.System;
using Yi.Framework.Rbac.Application.Contracts.IServices;
using Yi.Framework.Rbac.Application.Services.System.Dto;
using Yi.Framework.Rbac.Application.Services.System.Exporting;
using Yi.Framework.Rbac.Domain.Entities;
using Yi.Framework.Rbac.Domain.Shared.Enums;
using Yi.Framework.SqlSugarCore.Abstractions;

namespace Yi.Framework.Rbac.Application.Services.System
{
    /// <summary>
    /// Menu服务实现
    /// </summary>
    public class MenuService : YiCrudAppService<MenuAggregateRoot, MenuGetOutputDto, MenuGetListOutputDto, Guid, MenuGetListInputVo, MenuCreateInputVo, MenuUpdateInputVo>,
       IMenuService
    {
        private readonly ISqlSugarRepository<MenuAggregateRoot, Guid> _repository;
        private readonly ISystemExcelExporter _systemExcelExporter;
        private readonly IAppFolders _appFolders;
        public MenuService(ISqlSugarRepository<MenuAggregateRoot, Guid> repository,
            ISystemExcelExporter systemExcelExporter,
            IAppFolders appFolders) : base(repository)
        {
            _repository = repository;
            _systemExcelExporter = systemExcelExporter;
            _appFolders = appFolders;
        }



        //[HttpDelete("menu/delete")]
        //public async Task<bool> Delete(Guid menuId)
        //{
        //    var menu = await _repository.GetFirstAsync(c=>c.Id==menuId).ConfigureAwait(false);
        //    if(menu!=null)
        //    {
        //        await _repository.DeleteAsync(menu.Id).ConfigureAwait(false);
        //        return true;
        //    }
        //    return false;
        //}

        public override async Task<PagedResultDto<MenuGetListOutputDto>> GetListAsync(MenuGetListInputVo input)
        {
            RefAsync<int> total = 0;
            var entities = await _repository._DbQueryable.WhereIF(!string.IsNullOrEmpty(input.MenuName), x => x.MenuName.Contains(input.MenuName!))
                        .WhereIF(input.State is not null, x => x.State == input.State)
                        .Where(x=>x.MenuSource==input.MenuSource && x.IsDeleted==false)
                        .OrderByDescending(x => x.OrderNum)
                        .ToListAsync();
            return new PagedResultDto<MenuGetListOutputDto>(total, await MapToGetListOutputDtosAsync(entities));
        }

        /// <summary>
        /// 导入菜单
        /// </summary>
        /// <param name="input"></param>
        /// <returns></returns>
        /// <exception cref="UserFriendlyException"></exception>
        [HttpPost("menu/menuImportExcel")]
        public async Task MenuImportExcel([FromBody] ImportExcelInput input)
        {
            var tempFilePath = Path.Combine(_appFolders.TempFileUploadFolder, input.FileName);
            try
            {
                var menus = await _repository._DbQueryable.ToListAsync();
                foreach (var v in menus)
                {
                    await _repository.DeleteDirectAsync(c => c.Id == v.Id);
                }

                //using (var uow = _unitOfWorkManager.Begin())
                //{
                //    await _repository.HardDeleteAsync(menus);
                //    await uow.CompleteAsync();
                //}
                var dataParent = MiniExcel.Query<MenuImportExcelDto>(tempFilePath).Where(c => c.ParentId == Guid.Empty).ToList();
                var data = MiniExcel.Query<MenuImportExcelDto>(tempFilePath).Where(c => c.ParentId != Guid.Empty).ToList();

                foreach (var menu in dataParent)
                {
                    var menuEntity = new MenuAggregateRoot(menu.Id)
                    {
                        MenuType = GetMenuType(menu.MenuTypeName),
                        MenuName = menu.MenuName,
                        Router = menu.Router,
                        RouterName = menu.RouterName,
                        Component = menu.Component,
                        PermissionCode = menu.PermissionCode,
                        MenuIcon = menu.MenuIcon,
                        IsLink = menu.IsLink,
                        IsCache = menu.IsCache,
                        IsShow = menu.IsShow,
                        Remark = menu.Remark,
                        Query = menu.Query,
                        OrderNum = menu.OrderNum,
                        State = menu.State,
                        MenuSource = MenuSourceEnum.Pure
                    };
                    await _repository.InsertAsync(menuEntity).ConfigureAwait(false);
                }
                foreach (var childMenu in data)
                {
                    var menuEntity = new MenuAggregateRoot(childMenu.Id)
                    {
                        ParentId = childMenu.ParentId,
                        MenuType = GetMenuType(childMenu.MenuTypeName),
                        MenuName = childMenu.MenuName,
                        Router = childMenu.Router,
                        RouterName = childMenu.RouterName,
                        Component = childMenu.Component,
                        PermissionCode = childMenu.PermissionCode,
                        MenuIcon = childMenu.MenuIcon,
                        IsLink = childMenu.IsLink,
                        IsCache = childMenu.IsCache,
                        IsShow = childMenu.IsShow,
                        Remark = childMenu.Remark,
                        Query = childMenu.Query,
                        OrderNum = childMenu.OrderNum,
                        State = childMenu.State,
                        MenuSource = MenuSourceEnum.Pure
                    };
                    await _repository.InsertAsync(menuEntity).ConfigureAwait(false);
                }
            }
            catch (Exception ex)
            {
                throw new UserFriendlyException($"导入失败，错误信息：{ex.Message}");
            }
        }

        /// <summary>
        /// 导出菜单
        /// </summary>
        /// <param name="input"></param>
        /// <returns></returns>
        [HttpGet("menu/getMenusToExcel")]
        public async Task<FileDto> GetListToExcel(MenuGetListInputVo input)
        {
            var entities = await _repository._DbQueryable.WhereIF(!string.IsNullOrEmpty(input.MenuName), x => x.MenuName.Contains(input.MenuName!))
                        .WhereIF(input.State is not null, x => x.State == input.State)
                        .Where(x => x.MenuSource == input.MenuSource && x.IsDeleted == false)
                        .OrderByDescending(x => x.OrderNum)
                        .ToListAsync();
            var items = await MapToGetListOutputDtosAsync(entities);
    
            return await _systemExcelExporter
                .ExportMenuExcelToFile(items);
        }

        public MenuTypeEnum GetMenuType(string menuTypeName)
        {
            MenuTypeEnum result = MenuTypeEnum.Menu;
            switch (menuTypeName)
            {
                case "目录":
                    result = MenuTypeEnum.Catalogue;
                    break;
                case "菜单":
                    result = MenuTypeEnum.Menu;
                    break;
                case "组件":
                    result = MenuTypeEnum.Component;
                    break;
                default:
                    break;
            }
            return result;
        }

        /// <summary>
        /// 查询当前角色的菜单
        /// </summary>
        /// <param name="roleId"></param>
        /// <returns></returns>
        public async Task<List<MenuGetListOutputDto>> GetListRoleIdAsync(Guid roleId)
        {
            var entities = await _repository._DbQueryable.Where(m => !m.IsDeleted && SqlFunc.Subqueryable<RoleMenuEntity>().Where(rm => rm.RoleId == roleId && rm.MenuId == m.Id).Any()).ToListAsync();

            return await MapToGetListOutputDtosAsync(entities);
        }

        [HttpGet("menu/getTreeRoleId")]
        public async Task<List<MenuTree>> GetTreeRoleIdAsync(Guid roleId)
        {
            var entities = await _repository._DbQueryable
                .Where(m=>m.IsDeleted==false)
                .Where(m => SqlFunc.Subqueryable<RoleMenuEntity>().Where(rm => rm.RoleId == roleId && rm.MenuId == m.Id ).Any())
            .ToListAsync();
            List<MenuTree> result = new List<MenuTree>();
            foreach(var c in entities)
            {
                result.Add(new MenuTree
                {
                    Id = c.Id,
                    ParentId = c.ParentId,
                    Name = c.MenuName,
                    Path = c.Component,
                    Meta = new MenuMeta
                    {
                        Icon = c.MenuIcon,
                        Title = c.MenuName,
                        Component = c.Component,
                        //Roles = new List<string>() { c.PermissionCode },
                        Auths = new List<string>() { c.PermissionCode },
                        FrameSrc = c.Router,
                        FrameLoading = c.IsCache.ToString(),
                        KeepAlive = c.IsCache,
                        ShowLink = c.IsShow
                    }
                });
            }

            var menuTree = result.ToTree((r, c) =>
            {
                return c.ParentId == Guid.Parse("00000000-0000-0000-0000-000000000000");
            },
              (r, c) =>
              {
                  return r.Id == c.ParentId;
              },
              (r, datalist) =>
              {
                  r.Children = r.Children ?? new List<MenuTree>();
                  if (r.Children!=null)
                  {
                      r.Children.AddRange(datalist);
                  }
              });

            return menuTree;
        }
    }
}
