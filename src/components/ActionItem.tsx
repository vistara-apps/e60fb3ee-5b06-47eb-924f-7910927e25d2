'use client'

import React, { useState } from 'react'
import { Calendar, Clock, Edit3, Trash2, Bell, CheckCircle2, Circle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { formatDate, formatRelativeTime, getPriorityColor, getStatusColor, cn } from '@/lib/utils'
import type { ActionItemProps } from '@/types'

export function ActionItem({
  action,
  variant = 'checkbox',
  onStatusChange,
  onEdit,
  onDelete
}: ActionItemProps) {
  const [isCompleting, setIsCompleting] = useState(false)
  
  const handleStatusToggle = async () => {
    if (!onStatusChange) return
    
    setIsCompleting(true)
    const newStatus = action.status === 'completed' ? 'pending' : 'completed'
    
    try {
      await onStatusChange(action.actionId, newStatus)
    } catch (error) {
      console.error('Failed to update action status:', error)
    } finally {
      setIsCompleting(false)
    }
  }

  const isOverdue = action.dueDate && new Date(action.dueDate) < new Date() && action.status !== 'completed'
  const isDueSoon = action.dueDate && new Date(action.dueDate).getTime() - new Date().getTime() < 24 * 60 * 60 * 1000 && action.status !== 'completed'

  if (variant === 'reminder') {
    return (
      <Card className={cn(
        "transition-all duration-200",
        isOverdue && "border-red-200 bg-red-50",
        isDueSoon && !isOverdue && "border-yellow-200 bg-yellow-50"
      )}>
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-1">
              {isOverdue ? (
                <AlertCircle className="w-5 h-5 text-red-500" />
              ) : isDueSoon ? (
                <Clock className="w-5 h-5 text-yellow-500" />
              ) : (
                <Bell className="w-5 h-5 text-sh-primary" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-medium text-sh-text leading-relaxed">
                  {action.actionText}
                </p>
                
                <div className="flex items-center space-x-1 ml-2">
                  {onEdit && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(action.actionId)}
                      className="h-auto p-1 text-sh-muted hover:text-sh-primary"
                    >
                      <Edit3 className="w-3 h-3" />
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(action.actionId)}
                      className="h-auto p-1 text-sh-muted hover:text-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-xs">
                {action.dueDate && (
                  <div className={cn(
                    "flex items-center space-x-1",
                    isOverdue ? "text-red-600" : isDueSoon ? "text-yellow-600" : "text-sh-muted"
                  )}>
                    <Calendar className="w-3 h-3" />
                    <span>
                      {isOverdue ? 'Overdue' : isDueSoon ? 'Due soon' : `Due ${formatDate(action.dueDate)}`}
                    </span>
                  </div>
                )}
                
                {action.category && (
                  <span className="px-2 py-1 rounded-full bg-sh-bg text-sh-muted capitalize">
                    {action.category}
                  </span>
                )}
                
                {action.priority && (
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    getPriorityColor(action.priority)
                  )}>
                    {action.priority}
                  </span>
                )}
              </div>
              
              {isOverdue && (
                <p className="text-xs text-red-600 mt-2 font-medium">
                  This action is overdue. Please complete it as soon as possible.
                </p>
              )}
              
              {isDueSoon && !isOverdue && (
                <p className="text-xs text-yellow-600 mt-2 font-medium">
                  This action is due within 24 hours.
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn(
      "transition-all duration-200 hover:shadow-sh-card",
      action.status === 'completed' && "opacity-75",
      isOverdue && "border-red-200",
      isDueSoon && !isOverdue && "border-yellow-200"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-0.5">
            <Checkbox
              checked={action.status === 'completed'}
              onCheckedChange={handleStatusToggle}
              disabled={isCompleting}
              className="data-[state=checked]:bg-sh-primary"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <p className={cn(
                "text-sm leading-relaxed",
                action.status === 'completed' ? "text-sh-muted line-through" : "text-sh-text"
              )}>
                {action.actionText}
              </p>
              
              <div className="flex items-center space-x-1 ml-2">
                {onEdit && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(action.actionId)}
                    className="h-auto p-1 text-sh-muted hover:text-sh-primary"
                  >
                    <Edit3 className="w-3 h-3" />
                  </Button>
                )}
                {onDelete && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(action.actionId)}
                    className="h-auto p-1 text-sh-muted hover:text-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-xs">
              <span className={cn(
                "px-2 py-1 rounded-full text-xs font-medium",
                getStatusColor(action.status)
              )}>
                {action.status === 'in-progress' ? 'In Progress' : 
                 action.status === 'completed' ? 'Completed' :
                 action.status === 'overdue' ? 'Overdue' : 'Pending'}
              </span>
              
              {action.dueDate && (
                <div className={cn(
                  "flex items-center space-x-1",
                  isOverdue ? "text-red-600" : isDueSoon ? "text-yellow-600" : "text-sh-muted"
                )}>
                  <Calendar className="w-3 h-3" />
                  <span>Due {formatDate(action.dueDate)}</span>
                </div>
              )}
              
              {action.category && (
                <span className="text-sh-muted capitalize">
                  {action.category}
                </span>
              )}
              
              {action.priority && (
                <span className={cn(
                  "px-2 py-1 rounded-full text-xs font-medium",
                  getPriorityColor(action.priority)
                )}>
                  {action.priority}
                </span>
              )}
            </div>
            
            <div className="flex items-center justify-between mt-2 text-xs text-sh-muted">
              <span>Created {formatRelativeTime(action.createdAt)}</span>
              
              {isOverdue && (
                <span className="text-red-600 font-medium">Overdue</span>
              )}
              
              {isDueSoon && !isOverdue && (
                <span className="text-yellow-600 font-medium">Due Soon</span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
