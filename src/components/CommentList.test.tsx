import { render, screen } from "@testing-library/react"
import CommentList from "./CommentList"
import type { Comment } from "../App"

describe('CommentList Rendering', () => {
    it('should render empty state message when no comments', async () => {
        const comments: Comment[] = []
        render(<CommentList comments={comments} />)

        expect(screen.getByTestId("comment-list")).toHaveTextContent("No comments yet. Be the first to comment!")
    })
    it('should render empty state message when no comments', async () => {
        const comments: Comment[] = [{
            id: '1',
            text: 'testing',
            timestamp: new Date()
        }]
        render(<CommentList comments={comments} />)

        const commentItems = screen.getAllByTestId("comment-item")
        expect(commentItems.length).toEqual(1)
        expect(commentItems[0]).toHaveTextContent('testing')
    })

    it('should render empty state message when no comments', async () => {
        const comments: Comment[] = [{
            id: '1',
            text: 'testing',
            timestamp: new Date()
        }, {
            id: '2',
            text: 'comment item 2',
            timestamp: new Date("2024-12-12T10:10:10")
        }]
        render(<CommentList comments={comments} />)

        const commentItems = screen.getAllByTestId("comment-item")
        expect(commentItems.length).toEqual(2)
        expect(commentItems[0]).toHaveTextContent('testing')
        expect(commentItems[1]).toHaveTextContent('comment item 2')
    })
})