#!/usr/bin/env python3
"""Regression tests for compare_runs.py.

Run with: python3 -m pytest test_compare_runs.py -v
      or: python3 test_compare_runs.py
"""
import io
import sys
import os
import tempfile
import unittest
from pathlib import Path
from PIL import Image

# Import the module under test
sys.path.insert(0, str(Path(__file__).parent))
from compare_runs import compare_dirs


def _solid_png(path: str, color: tuple, size: tuple = (10, 10)) -> None:
    """Write a solid-color PNG to path."""
    img = Image.new('RGB', size, color)
    img.save(path)


class TestCompareDirsIdentical(unittest.TestCase):

    def setUp(self):
        self.dir1 = tempfile.mkdtemp()
        self.dir2 = tempfile.mkdtemp()

    def test_single_identical_file(self):
        _solid_png(f"{self.dir1}/a.png", (255, 0, 0))
        _solid_png(f"{self.dir2}/a.png", (255, 0, 0))
        self.assertTrue(compare_dirs(self.dir1, self.dir2))

    def test_multiple_identical_files(self):
        for name in ('a.png', 'b.png', 'c.png'):
            _solid_png(f"{self.dir1}/{name}", (0, 128, 0))
            _solid_png(f"{self.dir2}/{name}", (0, 128, 0))
        self.assertTrue(compare_dirs(self.dir1, self.dir2))

    def test_expected_count_matches(self):
        for name in ('a.png', 'b.png'):
            _solid_png(f"{self.dir1}/{name}", (0, 0, 255))
            _solid_png(f"{self.dir2}/{name}", (0, 0, 255))
        self.assertTrue(compare_dirs(self.dir1, self.dir2, expected=2))

    def test_non_png_files_ignored(self):
        # .jpg and .txt files must not interfere
        _solid_png(f"{self.dir1}/a.png", (1, 2, 3))
        _solid_png(f"{self.dir2}/a.png", (1, 2, 3))
        Path(f"{self.dir1}/readme.txt").write_text("ignored")
        Path(f"{self.dir2}/other.jpg").write_text("ignored")
        self.assertTrue(compare_dirs(self.dir1, self.dir2))


class TestCompareDirsDiffers(unittest.TestCase):

    def setUp(self):
        self.dir1 = tempfile.mkdtemp()
        self.dir2 = tempfile.mkdtemp()

    def test_different_pixels(self):
        _solid_png(f"{self.dir1}/a.png", (255, 0, 0))
        _solid_png(f"{self.dir2}/a.png", (0, 0, 255))  # blue vs red
        self.assertFalse(compare_dirs(self.dir1, self.dir2))

    def test_different_dimensions(self):
        _solid_png(f"{self.dir1}/a.png", (100, 100, 100), size=(10, 10))
        _solid_png(f"{self.dir2}/a.png", (100, 100, 100), size=(20, 20))
        self.assertFalse(compare_dirs(self.dir1, self.dir2))

    def test_mixed_identical_and_differs(self):
        _solid_png(f"{self.dir1}/a.png", (0, 255, 0))
        _solid_png(f"{self.dir2}/a.png", (0, 255, 0))  # identical
        _solid_png(f"{self.dir1}/b.png", (255, 0, 0))
        _solid_png(f"{self.dir2}/b.png", (0, 0, 255))  # differs
        self.assertFalse(compare_dirs(self.dir1, self.dir2))


class TestCompareDirsMissing(unittest.TestCase):

    def setUp(self):
        self.dir1 = tempfile.mkdtemp()
        self.dir2 = tempfile.mkdtemp()

    def test_file_missing_in_run2(self):
        _solid_png(f"{self.dir1}/a.png", (1, 1, 1))
        _solid_png(f"{self.dir1}/b.png", (2, 2, 2))
        _solid_png(f"{self.dir2}/a.png", (1, 1, 1))
        # b.png is missing in dir2
        self.assertFalse(compare_dirs(self.dir1, self.dir2))

    def test_all_files_missing_in_run2(self):
        _solid_png(f"{self.dir1}/a.png", (5, 5, 5))
        # dir2 is empty → 0 PNGs
        self.assertFalse(compare_dirs(self.dir1, self.dir2))


class TestCompareDirsExtra(unittest.TestCase):

    def setUp(self):
        self.dir1 = tempfile.mkdtemp()
        self.dir2 = tempfile.mkdtemp()

    def test_extra_file_in_run2(self):
        _solid_png(f"{self.dir1}/a.png", (10, 10, 10))
        _solid_png(f"{self.dir2}/a.png", (10, 10, 10))
        _solid_png(f"{self.dir2}/b.png", (20, 20, 20))  # extra in run2
        self.assertFalse(compare_dirs(self.dir1, self.dir2))


class TestCompareDirsEmpty(unittest.TestCase):

    def setUp(self):
        self.dir1 = tempfile.mkdtemp()
        self.dir2 = tempfile.mkdtemp()

    def test_empty_run1(self):
        # dir1 has no PNGs; dir2 has one
        _solid_png(f"{self.dir2}/a.png", (1, 1, 1))
        self.assertFalse(compare_dirs(self.dir1, self.dir2))

    def test_empty_run2(self):
        # dir1 has one PNG; dir2 has no PNGs
        _solid_png(f"{self.dir1}/a.png", (1, 1, 1))
        self.assertFalse(compare_dirs(self.dir1, self.dir2))

    def test_both_empty(self):
        self.assertFalse(compare_dirs(self.dir1, self.dir2))


class TestCompareDirsExpected(unittest.TestCase):

    def setUp(self):
        self.dir1 = tempfile.mkdtemp()
        self.dir2 = tempfile.mkdtemp()

    def test_expected_count_mismatch_run1(self):
        # Only 1 file but expected=2
        _solid_png(f"{self.dir1}/a.png", (1, 1, 1))
        _solid_png(f"{self.dir2}/a.png", (1, 1, 1))
        self.assertFalse(compare_dirs(self.dir1, self.dir2, expected=2))

    def test_expected_count_mismatch_run2(self):
        # run1 has 2, run2 has 1 extra but expected=2 so run2 fails count check (3 != 2)
        _solid_png(f"{self.dir1}/a.png", (1, 1, 1))
        _solid_png(f"{self.dir1}/b.png", (2, 2, 2))
        _solid_png(f"{self.dir2}/a.png", (1, 1, 1))
        _solid_png(f"{self.dir2}/b.png", (2, 2, 2))
        _solid_png(f"{self.dir2}/c.png", (3, 3, 3))  # extra
        # expected=2 fails on run2 count (3 != 2)
        self.assertFalse(compare_dirs(self.dir1, self.dir2, expected=2))

    def test_expected_count_correct_but_pixels_differ(self):
        # Correct count passes, but pixel diff still causes failure
        _solid_png(f"{self.dir1}/a.png", (255, 0, 0))
        _solid_png(f"{self.dir2}/a.png", (0, 0, 255))
        self.assertFalse(compare_dirs(self.dir1, self.dir2, expected=1))

    def test_expected_count_zero_rejected(self):
        # Both dirs empty: len(files1)==0 guard fires before the expected check.
        # Separately: with files present and expected=0, the count-mismatch guard fires.
        self.assertFalse(compare_dirs(self.dir1, self.dir2, expected=0))
        # Also verify count-mismatch branch when dirs are non-empty
        _solid_png(f"{self.dir1}/a.png", (1, 1, 1))
        _solid_png(f"{self.dir2}/a.png", (1, 1, 1))
        self.assertFalse(compare_dirs(self.dir1, self.dir2, expected=0))


if __name__ == '__main__':
    unittest.main(verbosity=2)