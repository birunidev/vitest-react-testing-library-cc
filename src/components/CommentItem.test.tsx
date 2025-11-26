import { render, screen } from "@testing-library/react"
import type { Comment } from "../App"
import CommentItem from "./CommentItem"

describe("CommentItem Rendering", () => {
    it('should render the commment text', async () => {
        const mockComment: Comment = {
            id: '1',
            text: "testing",
            timestamp: new Date()
        }

        render(<CommentItem comment={mockComment} />)
        const commentItem = screen.getByTestId("comment-item")
        expect(commentItem).toBeInTheDocument()
    })

    it('should format timestamp correctly', async () => {
        const mockComment: Comment = {
            id: '1',
            text: "testing",
            timestamp: new Date("2023-12-01T01:10:00")
        }

        render(<CommentItem comment={mockComment} />)
        const timestamp = screen.getByTestId('comment-item-timestamp')
        expect(timestamp).toHaveTextContent("Dec 1, 2023, 01:10 AM")
    })

    it('should handle of long text', async () => {
        const longText = "A".repeat(500)
        const mockComment: Comment = {
            id: '1',
            text: longText,
            timestamp: new Date("2023-12-01T01:10:00")
        }

        render(<CommentItem comment={mockComment} />)
        expect(screen.getByTestId('comment-item')).toBeInTheDocument()
        expect(screen.getByTestId('comment-item')).toHaveTextContent("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")
    })

    it('should handle of special characters', async () => {
        const specialChars = "Comment with special chars &<>"
        const mockComment: Comment = {
            id: '1',
            text: specialChars,
            timestamp: new Date("2023-12-01T01:10:00")
        }

        render(<CommentItem comment={mockComment} />)
        expect(screen.getByTestId('comment-item')).toBeInTheDocument()
        expect(screen.getByTestId('comment-item')).toHaveTextContent("&<>")
    })
})