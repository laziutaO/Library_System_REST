using Azure.Core;
using BusinessLogicLayer.DTOs;
using DataAccessLayer.Entities;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessLogicLayer.Mapping
{
    public static class DtoToEBookMapper
    {
        public static void UpdateDtoToEBook(this EBookUpdateRequest bookDto, Ebook ebook)
        {
            ebook.Title = bookDto.title;
            ebook.ISBN = bookDto.isbn;
            ebook.Publisher = bookDto.publisher;
            ebook.Year = bookDto.year;
            ebook.PagesCount = bookDto.pagesCount;
            ebook.Description = bookDto.description;
            ebook.CoverImageUrl = bookDto.coverImageUrl;
            ebook.FileUrl = bookDto.fileUrl;
            ebook.BookAccessType = bookDto.bookAccessType;
        }

        public static void CreateDtoToEBook(this EBookCreateRequest bookDto, Ebook ebook)
        {
            ebook.Title = bookDto.Title;
            ebook.ISBN = bookDto.ISBN;
            ebook.Publisher = bookDto.Publisher;
            ebook.Year = bookDto.Year;
            ebook.PagesCount = bookDto.PagesCount;
            ebook.Description = bookDto.Description;
            ebook.CoverImageUrl = bookDto.CoverImageUrl;
            ebook.FileUrl = bookDto.FileUrl;
            ebook.BookAccessType = bookDto.BookAccessType;
        }
    }
}
