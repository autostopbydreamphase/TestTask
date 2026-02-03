using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TestTask.Models;

public class HomeController : Controller
{
    private readonly ApplicationDbContext _context;

    public HomeController(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IActionResult> Index()
    {
        return View(await _context.Contacts.ToListAsync());
    }

    [HttpPost]
    public async Task<IActionResult> Create(Contact contact)
    {
        Console.WriteLine("CREATE CALLED");

        _context.Contacts.Add(contact);
        await _context.SaveChangesAsync();

        return RedirectToAction("Index");
    }



    [HttpPost]
    public async Task<IActionResult> Edit(Contact contact)
    {
        _context.Contacts.Update(contact);
        await _context.SaveChangesAsync();
        return RedirectToAction("Index");
    }

    [HttpPost]
    public async Task<IActionResult> Delete(int id)
    {
        var contact = await _context.Contacts.FindAsync(id);
        if (contact != null)
        {
            _context.Contacts.Remove(contact);
            await _context.SaveChangesAsync();
        }
        return RedirectToAction("Index");
    }
}
