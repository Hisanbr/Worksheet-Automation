# Workbook Automation Toolkit

Adobe Illustrator scripts created to remove repetitive production work during workbook design.

Most of these scripts were built after getting annoyed by doing the same action hundreds of times.

---
1st Script****
# Gridsend.jsx

## Problem

During workbook production, letters, shapes, and answers are often scattered across dozens or even hundreds of artboards.

A typical workflow looks like:

Artboard 1 → Copy a letter

Travel to Artboard 68 → Paste

Travel to Artboard 2 → Copy another letter

Travel back to Artboard 68 → Paste

Repeat 20–50 times.

Most of the time is wasted navigating around the document rather than doing actual work.

## Solution

Gridsend acts like a collection system.

It allows you to stay wherever the object is located, select it, and send a copy directly to the next available box on a worksheet page located anywhere in the document.

No manual navigation required.

## Example

Before:

Artboard 1 → Select "ক"

Run Gridsend

Artboard 68 → Box 1 automatically receives "ক"

---

Artboard 27 → Select "খ"

Run Gridsend

Artboard 68 → Box 2 automatically receives "খ"

---

Artboard 143 → Select "গ"

Run Gridsend

Artboard 68 → Box 3 automatically receives "গ"

## How To Use

### Step 1: Initialize

Select all worksheet boxes.

Run Gridsend.

Enter:

1

The grid is now initialized.

---

### Step 2: Send Objects

Select any letter, shape, or grouped object.

Run Gridsend.

Enter:

2

The selected object is duplicated and automatically placed into the next available box.

The original object remains untouched.

---

### Step 3: Reset

Run Gridsend.

Enter:

3

The next object will be placed into Box 1 again.

## Created For

- Bangla letter tracing worksheets
- Matching activities
- Picture labeling exercises
- Large Illustrator documents with many artboards
- Situations where navigation takes longer than actual design work

## Time Saved

Instead of:

Copy → Travel → Paste → Travel Back

The workflow becomes:

Select → Send

The farther apart the source artboards and worksheet page are, the more useful this script becomes.




---
2nd Script*******
# ShufflePicture.jsx

## Problem

Picture matching worksheets become predictable.

The pictures stay in the same locations every time.

Creating worksheet variations manually means dragging 20–30 pictures around and making sure nothing is accidentally duplicated or missed.

## Solution

ShufflePicture automatically swaps picture positions across the page.

Instead of moving every picture manually, the script redistributes them in a few seconds.

## Example

Before:

Rice    Lock    Teeth    Boat    Plate

Dates   Banana  Clock    Okra    Rose

Basket  Glasses Cat      Jug     Umbrella

Lips    Parrot  Fruit    Deer    Lid

---

After:

Fruit   Glasses Dates    Rose    Deer

Rice    Cat     Banana   Okra    Lock

Parrot  Teeth   Lid      Boat    Jug

Umbrella Lips   Plate    Clock   Basket

## How To Use

Select all pictures.

Do NOT select:

- Answer boxes
- Decorative elements
- Borders
- Text

Run ShufflePicture.

The script will randomly redistribute all selected pictures among the existing picture positions.

## Created For

- Picture matching worksheets
- Vocabulary worksheets
- Worksheet variations
- Preventing students from memorizing answer positions

## Time Saved

Instead of:

Drag → Align → Adjust → Repeat 20 times

The workflow becomes:

Select All → Run Script







---
3rd Script

# BanglaLetterRandomizer.jsx

## Problem

"Find the Letter" worksheets require many letters to be arranged randomly.

Creating these manually is repetitive and easy to mess up.

## Solution

The script automatically fills selected text objects with random Bangla letters while ensuring the target letter appears multiple times.

## Example

Target Letter:

ক

Generated Result:

ক   গ   ন   ত   প

র   ক   ল   স   ম

য   ব   ক   ড   হ

Students must find all occurrences of:

ক

## How To Use

Select all target text objects.

Run BanglaLetterRandomizer.

Enter the target letter.

Example:

ক

The script generates the activity automatically.

## Created For

- Find the Letter activities
- Bangla literacy worksheets
- Pre-primary education materials
- Letter recognition exercises

## Time Saved

Instead of manually typing and arranging dozens of letters,

The worksheet can be generated in seconds.

---

# Why This Repository Exists

Educational workbook production contains thousands of tiny repetitive actions.

Most of them are not difficult.

They are simply annoying.

Whenever a task reaches the point where doing it manually feels stupid, it becomes a candidate for automation.

This repository exists to collect those solutions.

---




# Current Scripts

- Gridsend.jsx
- ShufflePicture.jsx
- BanglaLetterRandomizer.jsx

More scripts will be added whenever a repetitive task becomes irritating enough to automate.

---

Created by Minhaj Uddin

Adobe Illustrator Workbook Automation Toolkit
