#include "cad/undo.h"

#include <utility>

namespace cad {

void CommandStack::push(std::string label, DocumentState before, DocumentState after) {
  undoStack_.push_back(Entry{std::move(label), std::move(before), std::move(after)});
  redoStack_.clear();
  while (undoStack_.size() > limit_) {
    undoStack_.erase(undoStack_.begin());
  }
}

bool CommandStack::undo(DocumentState& state) {
  if (undoStack_.empty()) return false;
  Entry entry = std::move(undoStack_.back());
  undoStack_.pop_back();
  state = entry.before;
  redoStack_.push_back(std::move(entry));
  return true;
}

bool CommandStack::redo(DocumentState& state) {
  if (redoStack_.empty()) return false;
  Entry entry = std::move(redoStack_.back());
  redoStack_.pop_back();
  state = entry.after;
  undoStack_.push_back(std::move(entry));
  return true;
}

void CommandStack::clear() {
  undoStack_.clear();
  redoStack_.clear();
}

}  // namespace cad
