using System;

namespace TestInforce.Helpers
{
    public static class ShortCodeGenerator
    {
        private const string Chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        private static readonly Random _random = new();

        public static string Generate(int length = 8)
        {
            var code = new char[length];
            for (int i = 0; i < length; i++)
            {
                code[i] = Chars[_random.Next(Chars.Length)];
            }
            return new string(code);
        }
    }
}